const bars = []
const connections = []
const lines = []
function create_connection_diagram(bars, connections, lines,svg) {

    bars.forEach(bar => {
        const barx = document.createElement("div");
        barx.classList.add("bar");
        barx.id = bar.name;
        barx.style.top = bar.y + "px";
        barx.style.left = bar.x + "px";
        barx.title = bar.name;
        barx.textContent = bar.name;
        document.body.appendChild(barx);
        bar.points.forEach(conn => {
            const connx = document.createElement("div");
            connx.classList.add("block-connection");
            connx.classList.add("noselect");
            connx.id = conn;
            connx.title = conn;
            connx.textContent = conn;
            //add mouse in and out event listeners
            connx.addEventListener("mouseover", move_in);
            connx.addEventListener("mouseout", move_output);
            barx.appendChild(connx);
        });

    });



    connections.forEach(conn => {
        const fromEl = document.getElementById(conn[0]);
        const toEl = document.getElementById(conn[1]);
        const fromRect = fromEl.getBoundingClientRect();
        const toRect = toEl.getBoundingClientRect();

        // create a path connection with horizontal and vertical
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        const startX = fromRect.right;
        const startY = fromRect.top + fromRect.height / 2;
        const endX = toRect.left;
        const endY = toRect.top + toRect.height / 2;
        const midX = (startX + endX) / 2;
        const midY = (startY + endY) / 2;

        const d = `M ${startX} ${startY} C ${midX} ${startY} ${midX} ${endY} ${endX} ${endY}`;
        path.setAttribute("d", d);
        path.setAttribute("stroke", "black");
        path.setAttribute("fill", "transparent");
        path.setAttribute("stroke-width", "2");
        //set title attribute to show on hover
        const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
        title.textContent = `Connection from ${conn[0]} to ${conn[1]}`;
        path.appendChild(title);
        svg.appendChild(path);
        //get line size
        const lineLength = lines.length
        lines.push({ id: `line_${lineLength + 1}`, from: conn[0], to: conn[1], path: path });

            

    });

}
function move_in(evt){
    //get element clicked
    const el=evt.currentTarget;
    //console.log("Clicked on connection block: ",el.id);
    //check the array connection and identify all connections related to this block
    const relatedConnections=connections.filter(c=>c[0]===el.id || c[1]===el.id);
   // console.log("Related connections: ",relatedConnections);
    //now change the font color of the clicked element to red and all related connection blocks to red
    relatedConnections.forEach(c=>{
        const fromEl=document.getElementById(c[0]);
        const toEl=document.getElementById(c[1]);
        fromEl.style.color="red";
        toEl.style.color="red";
    });

    //get all lines related to this block and change their stroke color to red
    lines.forEach(line=>{
        if(line.from===el.id || line.to===el.id){
            line.path.setAttribute("stroke","red");
            line.path.setAttribute("stroke-width","4");
        }
    });
    
}

function move_output(evt){
    const el=evt.currentTarget;
   // console.log("Clicked on connection block: ",el.id);
    //check the array connection and identify all connections related to this block
    const relatedConnections=connections.filter(c=>c[0]===el.id || c[1]===el.id);
    //console.log("Related connections: ",relatedConnections);
    //now change the font color of the clicked element to red and all related connection blocks to red
    relatedConnections.forEach(c=>{
        const fromEl=document.getElementById(c[0]);
        const toEl=document.getElementById(c[1]);
        fromEl.style.color="black";
        toEl.style.color="black";
    });

        lines.forEach(line=>{
        if(line.from===el.id || line.to===el.id){
            line.path.setAttribute("stroke","black");
            line.path.setAttribute("stroke-width","2");
        }
    });
}