// Shared by browser worker and Node solution tests. Each case gets fresh globals.
export function validateScript(task){
 if(!Array.isArray(task.tests)||!task.tests.length||typeof task.solution!=='string'||typeof task.starter!=='string'||typeof task.prompt!=='string')throw Error('Invalid script schema');
 for(const t of task.tests){
  if(!t||typeof t!=='object'||Array.isArray(t))throw Error('Invalid test');
  if('stdin' in t&&(!Array.isArray(t.stdin)||t.stdin.some(x=>typeof x!=='string'||/[\r\n]/.test(x))))throw Error('Invalid stdin');
  if('stdout' in t&&typeof t.stdout!=='string')throw Error('Invalid stdout');
  if('variables' in t&&(!t.variables||typeof t.variables!=='object'||Array.isArray(t.variables)||Object.keys(t.variables).some(k=>!/^[_\p{L}][_\p{L}\p{N}]*$/u.test(k))))throw Error('Invalid variables');
  if('ast' in t&&(!Array.isArray(t.ast)||!t.ast.length||t.ast.some(r=>typeof r!=='string'||! /^(call|keyword|assign|op|node):[A-Za-z_][A-Za-z_0-9]*$|^(comment|triple-string|newline-string|string-literal|int-literal|float-literal|nested-add-mult)$/.test(r))))throw Error('Invalid AST rules');
  if(!('stdout' in t)&&!Object.keys(t.variables??{}).length&&!t.ast?.length)throw Error('Missing assertion');
  if('hidden' in t&&typeof t.hidden!=='boolean')throw Error('Invalid hidden');
 }
}
const lf=s=>s.replace(/\r\n/g,'\n');
const trim=s=>lf(s).replace(/[ \t]+(?=\n|$)/g,'');
export function compareOutput(expected,actual){return {ok:trim(expected)===trim(actual),warning:trim(expected)===trim(actual)&&lf(expected)!==lf(actual)?'Пробелы или табуляция в конце строк проигнорированы.':''};}
export const astRules=String.raw`
import ast, tokenize

def missing_rules(code, rules):
    tree = ast.parse(code)
    nodes = list(ast.walk(tree))
    tokens = list(tokenize.generate_tokens(io.StringIO(code).readline))
    found = set()
    for n in nodes:
        found.add('node:' + type(n).__name__)
        if isinstance(n, ast.Call) and isinstance(n.func, ast.Name):
            found.add('call:' + n.func.id)
            if n.func.id == 'print':
                found.update('keyword:' + k.arg for k in n.keywords if k.arg)
        if isinstance(n, ast.Assign):
            found.update('assign:' + x.id for x in n.targets if isinstance(x, ast.Name))
        if isinstance(n, ast.BinOp):
            found.add('op:' + type(n.op).__name__)
            if isinstance(n.op, ast.Mult) and isinstance(n.left, ast.BinOp) and isinstance(n.left.op, ast.Add): found.add('nested-add-mult')
        if isinstance(n, ast.Constant):
            if type(n.value) is int: found.add('int-literal')
            if type(n.value) is float: found.add('float-literal')
            if type(n.value) is str:
                found.add('string-literal')
                if '\n' in n.value: found.add('newline-string')
    if any(t.type == tokenize.COMMENT for t in tokens): found.add('comment')
    if any(t.type == tokenize.STRING and t.string.startswith(("'''", '"""')) for t in tokens): found.add('triple-string')
    return [r for r in rules if r not in found]
`;
const harness=`
import json, io, contextlib, builtins

${astRules}

def run_case(code, spec):
    out, err = io.StringIO(), io.StringIO()
    lines = iter(spec.get('stdin', []))
    def read_input(prompt=''):
        try: return next(lines)
        except StopIteration: raise EOFError('Недостаточно входных данных') from None
    env = {'__name__': '__main__', '__builtins__': dict(vars(builtins), input=read_input)}
    def same(a,b):
        if type(a) is not type(b): return False
        if isinstance(b,list): return len(a)==len(b) and all(same(x,y) for x,y in zip(a,b))
        if isinstance(b,dict): return a.keys()==b.keys() and all(same(a[k],v) for k,v in b.items())
        return a==b
    error = None
    try:
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err): exec(compile(code,'<student>','exec'),env)
    except BaseException as e: error = type(e).__name__ + ': ' + str(e)
    if not error:
        missing = missing_rules(code, spec.get('ast', []))
        if missing: error = 'Не использована требуемая конструкция: ' + ', '.join(missing)
    checks = []
    for k,v in spec.get('variables',{}).items():
        present = k in env
        checks.append({'name':k,'ok':present and same(env[k],v),'expected':repr(v),'actual':repr(env[k])[:2000] if present else 'Переменная отсутствует'})
    return json.dumps({'stdout':out.getvalue(),'stderr':err.getvalue(),'error':error,'variables':checks},ensure_ascii=False)
`;
export async function executeScript(runtime,code,tests){
 const results=[];
 for(const spec of tests){
  const globals=runtime.toPy({code,specJSON:JSON.stringify(spec)});
  try{
   const raw=JSON.parse(await runtime.runPythonAsync(harness+'\nrun_case(code,json.loads(specJSON))',{globals}));
   const output='stdout' in spec?compareOutput(spec.stdout,raw.stdout):{ok:true};
   const ok=!raw.error&&output.ok&&raw.variables.every(v=>v.ok);
   results.push(spec.hidden?{ok,hidden:true}:{ok,expected:spec.stdout,actual:raw.stdout,variables:raw.variables,message:raw.error,warning:output.warning,stderr:raw.stderr});
  }finally{globals.destroy();}
 }
 return {ok:results.every(r=>r.ok),cases:results};
}
