import {useEffect,useRef} from 'react';
import {basicSetup} from 'codemirror';
import {EditorView} from '@codemirror/view';
import {EditorState,Compartment} from '@codemirror/state';
import {python} from '@codemirror/lang-python';
import {oneDark} from '@codemirror/theme-one-dark';
export default function CodeEditor({value,onChange,disabled=false}){
 const host=useRef(null),view=useRef(null),callback=useRef(onChange),lock=useRef(new Compartment());
 callback.current=onChange;
 useEffect(()=>{
  const theme=new Compartment();
  const v=new EditorView({parent:host.current,state:EditorState.create({doc:value,extensions:[basicSetup,python(),EditorState.tabSize.of(4),theme.of(document.documentElement.dataset.theme==='dark'?oneDark:[]),lock.current.of([EditorState.readOnly.of(disabled),EditorView.editable.of(!disabled)]),EditorView.contentAttributes.of({'aria-label':'Редактор Python',autocapitalize:'off',spellcheck:'false'}),EditorView.updateListener.of(u=>{if(u.docChanged)callback.current(u.state.doc.toString());})]})});
  view.current=v;
  const observer=new MutationObserver(()=>v.dispatch({effects:theme.reconfigure(document.documentElement.dataset.theme==='dark'?oneDark:[])}));
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  return()=>{observer.disconnect();v.destroy();view.current=null;};
 },[]);
 useEffect(()=>{view.current?.dispatch({effects:lock.current.reconfigure([EditorState.readOnly.of(disabled),EditorView.editable.of(!disabled)])});},[disabled]);
 useEffect(()=>{
  const v=view.current;
  if(v&&v.state.doc.toString()!==value)v.dispatch({changes:{from:0,to:v.state.doc.length,insert:value??''}});
 },[value]);
 return <div className="code-editor" ref={host}/>;
}