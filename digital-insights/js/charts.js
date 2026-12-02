let chartInstances=[];
function destroyCharts(){chartInstances.forEach(c=>c.destroy());chartInstances=[]}
function chartOptions(){
  return {responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{font:{size:9},color:"#98a0a5"}},y:{grid:{color:"rgba(120,130,135,.12)"},ticks:{font:{size:9},color:"#98a0a5"}}}};
}
function makeChart(id,type,data,options={}){
  if(!window.Chart||!document.getElementById(id))return;
  const ctx=document.getElementById(id);
  const c=new Chart(ctx,{type,data,options:{...chartOptions(),...options}});
  chartInstances.push(c);
}
function initOverviewCharts(){
  destroyCharts();
  makeChart("overviewDailyChart","bar",{labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],datasets:[{data:[42,58,44,72,64,78,68],backgroundColor:"#28bec9",borderRadius:4,barThickness:12}]});
  makeChart("overviewHourlyChart","line",{labels:["8AM","10AM","12PM","2PM","4PM","6PM","8PM"],datasets:[{data:[18,42,58,38,66,48,72],borderColor:"#25bac8",backgroundColor:"rgba(37,186,200,.12)",fill:true,tension:.38,borderWidth:2,pointRadius:3,pointBackgroundColor:"#25bac8"}]});
}
function initAnalyticsCharts(){
  destroyCharts();
  makeChart("analyticsBarChart","bar",{labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],datasets:[{data:[64,82,72,96,88,110,76],backgroundColor:"#28bec9",borderRadius:5}]});
  makeChart("analyticsDoughnutChart","doughnut",{labels:["Messages","Calls","Photos","Updates"],datasets:[{data:[42,18,28,12],backgroundColor:["#28bec9","#67c7a4","#806fd1","#f5a34a"],borderWidth:0}]},{cutout:"68%",plugins:{legend:{display:true,position:"bottom",labels:{boxWidth:8,font:{size:9}}}},scales:{}});
  makeChart("analyticsLineChart","line",{labels:["Week 1","Week 2","Week 3","Week 4"],datasets:[{data:[260,340,310,420],borderColor:"#28bec9",backgroundColor:"rgba(40,190,201,.1)",fill:true,tension:.35}]});
  makeChart("analyticsMonthlyChart","bar",{labels:["Jul","Aug","Sep","Oct","Nov","Dec"],datasets:[{data:[820,940,880,1080,1170,1284],backgroundColor:"#806fd1",borderRadius:4}]});
}
