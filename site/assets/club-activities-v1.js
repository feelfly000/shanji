/* Only approved factual event leads are rendered. Activity dates are China calendar dates. */
(() => {
  function shanghaiDate(now = new Date()) {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone:'Asia/Shanghai', year:'numeric', month:'2-digit', day:'2-digit' }).formatToParts(now).map(p=>[p.type,p.value]));
    return parts.year+'-'+parts.month+'-'+parts.day;
  }
  function refresh() {
    const today=shanghaiDate();
    for (const host of document.querySelectorAll('[data-public-club-events]')) {
      const grid=host.querySelector('[data-club-grid]'), count=host.querySelector('[data-club-count]'), empty=host.querySelector('[data-club-empty]');
      const cards=Array.from(grid.querySelectorAll('[data-activity-date]')).sort((a,b)=>a.dataset.activityDate.localeCompare(b.dataset.activityDate));
      let active=0;
      for(const item of cards) {
        grid.appendChild(item);
        item.hidden=(item.dataset.activityEnd || item.dataset.activityDate) < today;
        if(!item.hidden) active++;
      }
      grid.hidden=active===0; empty.hidden=active!==0;
      count.textContent=active+' 条活动线索 · 依活动日期排列';
    }
  }
  refresh();
  // Refresh at modest intervals and on return, so a long-open page rolls forward.
  setInterval(refresh,60000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh()});
})();
