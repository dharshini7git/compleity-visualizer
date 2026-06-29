const slider = document.getElementById("slider");
const value = document.getElementById("value");

let chart;

function drawChart(n){

    let x = [];
    let o1 = [];
    let olog = [];
    let on = [];
    let onlog = [];
    let on2 = [];

    for(let i=1;i<=n;i++){
        x.push(i);
        o1.push(1);
        olog.push(Math.log2(i));
        on.push(i);
        onlog.push(i*Math.log2(i));
        on2.push(i*i);
    }

    if(chart){
        chart.destroy();
    }

    chart = new Chart(document.getElementById("chart"),{
        type:'line',
        data:{
            labels:x,
            datasets:[
                {label:"O(1)",data:o1},
                {label:"O(log n)",data:olog},
                {label:"O(n)",data:on},
                {label:"O(n log n)",data:onlog},
                {label:"O(n²)",data:on2}
            ]
        }
    });
}

slider.oninput=function(){
    value.innerHTML=this.value;
    drawChart(Number(this.value));
}

drawChart(20);