const regions = {
    'A': { top: 50, left: 50, width: 150, height: 150, neighbors: ['B', 'C', 'D'] },
    'B': { top: 50, left: 200, width: 200, height: 100, neighbors: ['A', 'C', 'E','F'] },
    'C': { top: 150, left: 200, width: 100, height: 200, neighbors: ['A', 'B', 'D','F','G'] },
    'D': { top: 200, left: 50, width: 150, height: 150, neighbors: ['A', 'C'] },
    'E': { top: 50, left: 400, width: 150, height: 300, neighbors: [ 'B', 'F','G' ] },
    'F': { top: 150, left: 300, width: 100, height: 100, neighbors: [ 'C', 'B', 'E','G' ] },
    'G': { top: 250, left: 300, width: 100, height: 100, neighbors: ['F', 'C', 'E' ,] }



};
const colors = [ '#3357FF', '#33FF57', '#FF5733' ]; 

let colorAssignment = {}; 


function createMap ()
{
    const container = document.getElementById( 'map-container' );
    for ( let id in regions){
        let div = document.createElement( 'div' );
        div.id = `region-${ id }`;
        div.className = `region`;
        div.style.top = regions[ id ].top + 'px';
        div.style.left = regions[ id ].left + 'px';
        div.style.width = regions[ id ].width + 'px';
        div.style.height = regions[ id ].height + 'px';
        div.innerHTML = id;
        div.style.backgroundColor = '#ccc'; 
        container.appendChild( div );
  
    }
}


function is_Safe ( regionId, color )
{
    for ( let neighbor of regions[ regionId ].neighbors )
    {
        if ( colorAssignment[ neighbor ] === color ) return false;
    }
    return true;
}


async function solveMap(regionKeys,index) {
    
    if ( index === regionKeys.length ) return true;

    let currentRegion = regionKeys[ index ];

    for ( let color of colors )
    {
        if ( is_Safe( currentRegion, color ) )
        {
            colorAssignment[ currentRegion ] = color;
            document.getElementById( `region-${ currentRegion }` ).style.backgroundColor = color;

            await new Promise( r => setTimeout( r, 600 ) );


            if ( await solveMap( regionKeys, index + 1 ) ) return true;

            colorAssignment[ currentRegion ] = null;
            document.getElementById( `region-${ currentRegion }` ).style.backgroundColor = '#ccc';



        }
    }
    return false;

}


function resetMap ()
{
    colorAssignment = {};

    document.querySelectorAll( `.region` ).forEach( el => el.style.backgroundColor = '#ccc' );
    document.getElementById( 'status' ).innerHTML = "";
}

async function startSolving ()
{
    resetMap();

    const regionKeys = Object.keys( regions );

    document.getElementById( 'status' ).innerHTML = "جاري البحث عن حل...";    

    if ( await solveMap( regionKeys, 0 ) )
    {
        document.getElementById('status').innerHTML = "✅ تم التلوين بنجاح!";
    }else{
      document.getElementById('status').innerHTML = "❌ لا يوجد حل ممكن بـ 3 ألوان!"
    }
}

createMap();