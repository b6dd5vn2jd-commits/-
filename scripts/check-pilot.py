"""Execute revised examples and tasks in CPython; use the browser's AST rules."""
import builtins, contextlib, io, json, pathlib
base=pathlib.Path(__file__).resolve().parents[1]
root=base/'public/content'
exec((base/'src/services/script-runtime.js').read_text().split('export const astRules=String.raw`',1)[1].split('`;',1)[0])
def execute(code, lines):
    out=io.StringIO(); values=iter(lines)
    env={'__builtins__':dict(vars(builtins),input=lambda prompt='':next(values))}
    with contextlib.redirect_stdout(out): exec(compile(code,'<pilot>','exec'),env)
    return out.getvalue(),env
assert missing_rules('print(13)', ['op:Sub']) == ['op:Sub']
assert not missing_rules('print(19-6)', ['op:Sub'])
assert missing_rules('print(1)', ['comment']) == ['comment']
assert not missing_rules('# note\nprint(1)', ['comment'])
counts=dict(lessons=0,examples=0,predict=0,script_cases=0,fill=0,find_error=0,ast_cases=0,dynamic_scripts=0,static_scripts=0)
for p in sorted(root.glob('*.json')):
    l=json.loads(p.read_text())
    if not isinstance(l,dict) or not l.get('revision'): continue
    counts['lessons']+=1
    assert 6<=len(l['tasks'])<=8,p
    assert {'fill','find-error','script','predict'} <= {t['type'] for t in l['tasks']},p
    assert not any(t['type']=='fix' for t in l['tasks']),p
    assert any(t.get('transfer') and t['solution']!=l['example'] for t in l['tasks']),p
    assert execute(l['example'],l.get('exampleStdin',[]))[0]==l['exampleOutput'],p
    counts['examples']+=1
    for t in l['tasks']:
        if t['type'] in ('script','find-error') and 'requires_construct' in t:
            rules=t['requires_construct']
            assert isinstance(rules,list) and rules and all(isinstance(x,str) for x in rules),p
            assert not missing_rules(t['solution'],rules),(p,rules)
        if t['type']=='predict':
            assert execute(t['code'],t.get('stdin',[]))[0]==t['answer'],p
            counts['predict']+=1
        elif t['type']=='fill':
            for answer in t['answers']:
                code=t['code'].replace('___',answer,1)
                assert execute(code,t.get('stdin',[]))[0]==t['expectedOutput'],p
            counts['fill']+=1
        elif t['type']=='find-error':
            for case in t['tests']:
                assert execute(t['solution'],case.get('stdin',[]))[0]==case['stdout'],p
                try: wrong=execute(t['broken_code'],case.get('stdin',[]))[0]
                except Exception: pass
                else: assert wrong!=case['stdout'],p
            counts['find_error']+=1
        elif t['type']=='script':
            assert len(t['tests'])>=3,p
            dynamic=any(c.get('stdin') for c in t['tests'])
            if dynamic: assert len({tuple(c.get('stdin',[])) for c in t['tests']})>=3,p
            counts['dynamic_scripts' if dynamic else 'static_scripts']+=1
            for case in t['tests']:
                out,env=execute(t['solution'],case.get('stdin',[]))
                if 'stdout' in case: assert out==case['stdout'],p
                for k,v in case.get('variables',{}).items(): assert type(env[k]) is type(v) and env[k]==v,p
                if case.get('ast'):
                    assert not missing_rules(t['solution'],case['ast']),(p,case)
                    counts['ast_cases']+=1
                counts['script_cases']+=1
print('CPython: '+ ' '.join(f'{k}={v}' for k,v in counts.items()))
