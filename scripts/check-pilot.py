"""Independent CPython verification of revised lesson examples and tasks."""
import builtins, contextlib, io, json, pathlib
root=pathlib.Path(__file__).resolve().parents[1]/'public/content'
def execute(code, lines):
    out=io.StringIO(); values=iter(lines)
    env={'__builtins__':dict(vars(builtins),input=lambda prompt='':next(values))}
    with contextlib.redirect_stdout(out): exec(compile(code,'<pilot>','exec'),env)
    return out.getvalue(),env
counts=[0,0,0,0]
for p in sorted(root.glob('*.json')):
    l=json.loads(p.read_text())
    if not isinstance(l,dict) or not l.get('revision'): continue
    counts[0]+=1
    assert 5<=len(l['tasks'])<=8,p
    assert execute(l['example'],l.get('exampleStdin',[]))[0]==l['exampleOutput'],p
    counts[1]+=1
    for t in l['tasks']:
        if t['type']=='predict':
            assert execute(t['code'],t.get('stdin',[]))[0]==t['answer'],p
            counts[2]+=1
        elif t['type']=='script':
            for case in t['tests']:
                out,env=execute(t['solution'],case.get('stdin',[]))
                assert out==case['stdout'],p
                for k,v in case.get('variables',{}).items(): assert type(env[k]) is type(v) and env[k]==v,p
                counts[3]+=1
print('CPython: lessons=%d examples=%d predict=%d script cases=%d'%tuple(counts))
