import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyProgress,finishLesson,finishReview,streak,dueReviews,lessonReward} from '../src/services/progress.js';
const date=new Date(2026,0,1,12);
const lesson={id:'a',tasks:[{type:'quiz'}]};
test('reward',()=>assert.equal(lessonReward([{status:'correct'}]),30));
test('review scheduling',()=>{let s=finishLesson(emptyProgress(),lesson,[{taskIndex:0,status:'incorrect'}],date);assert.equal(dueReviews(s,date).length,0);assert.equal(dueReviews(s,new Date(2026,0,2)).length,1);s=finishReview(s,'a:0','correct',new Date(2026,0,2));assert.equal(s.xp,5);assert.equal(s.reviews['a:0'].due,'2026-01-05');assert.equal(streak(s,new Date(2026,0,2)),2);});
