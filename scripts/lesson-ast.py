import ast,json,sys
p=json.load(sys.stdin); errors=0; legacy=0
nodes={ast.FunctionDef:'def',ast.Return:'return',ast.Lambda:'lambda',ast.ClassDef:'class',ast.Import:'import',ast.ImportFrom:'import',ast.For:'for',ast.While:'while',ast.If:'if',ast.IfExp:'conditional-expression',ast.ListComp:'list-comprehension',ast.GeneratorExp:'generator-expression',ast.SetComp:'set-comprehension',ast.DictComp:'dict-comprehension',ast.Try:'try',ast.Raise:'raise',ast.Assert:'assert',ast.With:'with',ast.AsyncFunctionDef:'async-def',ast.Await:'await'}
for r in p['records']:
 try: tree=ast.parse(r['code'])
 except SyntaxError:
  if r['strict']: print('Syntax:',r['id'],r['i']);errors+=1
  continue
 used={nodes[type(n)] for n in ast.walk(tree) if type(n) in nodes}
 late=sorted(c for c in used if p['ledger'].get(c,10**9)>r['order'])
 if late:
  if r['strict']:print('Forward concepts:',r['id'],r['i'],late);errors+=1
  else:legacy+=1
print(f'AST: {len(p["records"])} fragments; legacy forward references: {legacy}; strict errors: {errors}')
sys.exit(bool(errors))
