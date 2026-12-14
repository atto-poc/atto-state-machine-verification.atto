// Independent bounded reference; not a compiled guest or runtime refinement proof.
function reservation(){
  const actions=["reserveA","reserveB","releaseA","releaseB"];
  const step=(s,a,mutant)=>a==="reserveA"&&s===0?1:a==="reserveB"&&s===0?2:a==="releaseA"&&s===1?0:a==="releaseB"&&s===2?0:mutant&&s===1&&a==="reserveB"?3:s;
  function explore(mutant){
    const q=[{s:0,trace:[]}],seen=new Set([0]);let edges=0;
    for(let i=0;i<q.length;i++)for(const a of actions){
      const {s,trace}=q[i],n=step(s,a,mutant);edges++;
      if(n<0||n>2||s!==0&&a.startsWith("reserve")&&n!==s)return {counterexample:[...trace,a],edges};
      if(!seen.has(n)){seen.add(n);q.push({s:n,trace:[...trace,a]});}
    }return {states:q.length,edges};
  }
  const good=explore(false),bad=explore(true);
  if(good.states!==3||good.edges!==12||bad.counterexample?.length!==2)throw Error("closure or shortest counterexample");
  // Cross-check shortest path against every length-one history independently.
  if(actions.some(a=>step(0,a,true)===3))throw Error("nonminimal witness");
  return {good,bad};
}
console.log(JSON.stringify(reservation()));
