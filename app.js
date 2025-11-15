let table = document.querySelector('#table')
let entity_list = []
let properties = [
{
    id: 0,
    type: 'road',
    color: 'rgb(0,0,0)'
},
{
    id: 1,
    type: 'wall',
    color: 'rgb(255, 255, 255)'
},
{
    id: 2,
    type: 'entity',
    color: 'rgba(165, 2, 180, 1)',
    direction: 'standing',
    speed: 2
},
{
    id: 3,
    type: 'entity',
    color: 'rgba(37, 228, 148, 1)',
    direction: 'standing',
    speed: 3
},
{
    id: 4,
    type: 'entity',
    color: 'rgba(37, 167, 228, 1)',
    direction: 'standing',
    speed: 3
},
{
    id: 5,
    type: 'entity',
    color: 'rgba(255, 172, 248, 1)',
    direction: 'standing',
    speed: 3
},
{
    id: 6,
    type: 'entity',
    color: 'rgba(110, 37, 228, 1)',
    direction: 'standing',
    speed: 3
},
{
    id: 7,
    type: 'point',
    color: 'rgba(255, 208, 0, 1)'
}
]
let table_arr = []
let wall_map = [
    [1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1],
    [1,7,0,0,0,0,0,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
    [1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1],
    [1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1],
    [1,0,1,0,0,0,0,0,0,0,0,0,1,0,1,1,0,1,0,0,2,0,0,0,0,0,0,1,0,1],
    [1,0,1,0,1,0,1,1,1,0,1,0,1,0,1,1,0,1,0,1,0,1,1,1,0,1,0,1,0,1],
    [0,0,1,0,1,0,0,1,0,0,1,0,1,0,0,0,0,1,0,1,0,0,1,0,0,1,0,1,0,0],
    [1,0,0,0,1,1,1,1,1,1,1,0,0,0,1,1,0,0,0,1,1,1,1,1,1,1,0,0,0,1],
    [0,0,1,0,1,0,0,1,0,0,1,0,1,0,0,0,0,1,0,1,0,0,1,0,0,1,0,1,0,0],
    [1,0,1,0,1,0,1,1,1,0,1,0,1,0,1,1,0,1,0,1,0,1,1,1,0,1,0,1,0,1],
    [1,0,1,0,0,0,0,0,0,0,0,0,1,0,1,1,0,1,0,0,0,0,0,0,0,0,0,1,0,1],
    [1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1],
    [1,0,1,0,1,1,0,1,0,1,1,0,1,0,0,0,0,1,0,1,1,0,1,0,1,1,0,1,0,1],
    [1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
    [1,1,1,1,0,1,1,1,1,1,0,1,0,1,3,6,1,0,1,0,1,1,1,1,1,0,1,1,1,1],
    [1,1,1,1,0,1,1,1,1,1,0,1,0,1,4,5,1,0,1,0,1,1,1,1,1,0,1,1,1,1],
    [1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
    [1,0,1,0,1,1,0,1,0,1,1,0,1,0,0,0,0,1,0,1,1,0,1,0,1,1,0,1,0,1],
    [1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1],
    [1,0,1,0,0,0,0,0,0,0,0,0,1,0,1,1,0,1,0,0,0,0,0,0,0,0,0,1,0,1],
    [1,0,1,0,1,0,1,1,1,0,1,0,1,0,1,1,0,1,0,1,0,1,1,1,0,1,0,1,0,1],
    [0,0,1,0,1,0,0,1,0,0,1,0,1,0,0,0,0,1,0,1,0,0,1,0,0,1,0,1,0,0],
    [1,0,0,0,1,1,1,1,1,1,1,0,0,0,1,1,0,0,0,1,1,1,1,1,1,1,0,0,0,1],
    [0,0,1,0,1,0,0,1,0,0,1,0,1,0,0,0,0,1,0,1,0,0,1,0,0,1,0,1,0,0],
    [1,0,1,0,1,0,1,1,1,0,1,0,1,0,1,1,0,1,0,1,0,1,1,1,0,1,0,1,0,1],
    [1,0,1,0,0,0,0,0,0,0,0,0,1,0,1,1,0,1,0,0,0,0,0,0,0,0,0,1,0,1],
    [1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1],
    [1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1],
    [1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
    [1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1],
]

function createMap(){

    for(let a = 0; a<30; a++){
        let tr = document.createElement('tr')
        let help_arr = []
        for(let b = 0; b<30; b++){
            let td = document.createElement('td')
            tr.appendChild(td)
            help_arr.push(td)
        }
        table_arr.push(help_arr)
        table.appendChild(tr)
    }
    console.log(table_arr)
}

function drawMap(){
    for(let a = 0; a < 30; a++){
        for(let b = 0; b < 30; b++){
            table_arr[a][b].style.backgroundColor = properties[wall_map[a][b]].color
            table_arr[a][b].innerHTML = ''
            if(properties[wall_map[a][b]].type == 'point'){
                table_arr[a][b].style.backgroundColor = properties[0].color
                table_arr[a][b].innerHTML = 'P'
                table_arr[a][b].style.color = properties[wall_map[a][b]].color
            }
        }
    }
}
createMap()
setInterval(drawMap, 100)
document.addEventListener('keydown', (e)=>{
    if(e.key == 'w'){
        properties[2].direction = 'up'
    }else if(e.key == 's'){
        properties[2].direction = 'down'
    }else if(e.key == 'a'){
        properties[2].direction = 'left'
    }else if(e.key == 'd'){
        properties[2].direction = 'right'
    }
    console.log(properties[2].direction)
})
for(let a = 0; a<properties.length; a++){
    if(properties[a].type =='entity'){
        for(let b = 0; b <wall_map.length; b++){
            for(let c = 0; c<wall_map[b].length;c++){
                if(wall_map[b][c] == a){
                    entity_list.push({
                        entity_id: a,
                        entity_y: b,
                        entity_x: c
                    })
                }
            }
        }
    }
    
}
for(let a = 0; a<1; a++){
    console.log(entity_list[a])
    let speed = 800 / properties[entity_list[a].entity_id].speed
    setInterval(()=>{
        if(properties[entity_list[a].entity_id].direction == 'up'){
            if(entity_list[a].entity_y==0){
                wall_map[entity_list[a].entity_y][entity_list[a].entity_x] = 0
                entity_list[a].entity_y = 29
                wall_map[entity_list[a].entity_y][entity_list[a].entity_x] = entity_list[a].entity_id
            }else if(wall_map[entity_list[a].entity_y-1][entity_list[a].entity_x] == 0){
                wall_map[entity_list[a].entity_y-1][entity_list[a].entity_x] = entity_list[a].entity_id
                wall_map[entity_list[a].entity_y][entity_list[a].entity_x] = 0
                entity_list[a].entity_y--
            }else{
               properties[entity_list[a].entity_id].direction = 'standing' 
            }
        }
        if(properties[entity_list[a].entity_id].direction == 'down'){
            if(entity_list[a].entity_y==29){
                wall_map[entity_list[a].entity_y][entity_list[a].entity_x] = 0
                entity_list[a].entity_y = 0
                wall_map[entity_list[a].entity_y][entity_list[a].entity_x] = entity_list[a].entity_id
            }else if(wall_map[entity_list[a].entity_y+1][entity_list[a].entity_x] == 0){
                wall_map[entity_list[a].entity_y+1][entity_list[a].entity_x] = entity_list[a].entity_id
                wall_map[entity_list[a].entity_y][entity_list[a].entity_x] = 0
                entity_list[a].entity_y++
            }else{
               properties[entity_list[a].entity_id].direction = 'standing' 
            }
        }
        if(properties[entity_list[a].entity_id].direction == 'left'){
            if(entity_list[a].entity_x==0){
                wall_map[entity_list[a].entity_y][entity_list[a].entity_x] = 0
                entity_list[a].entity_x = 29
                wall_map[entity_list[a].entity_y][entity_list[a].entity_x] = entity_list[a].entity_id
            }else if(wall_map[entity_list[a].entity_y][entity_list[a].entity_x-1] == 0){
                wall_map[entity_list[a].entity_y][entity_list[a].entity_x-1] = entity_list[a].entity_id
                wall_map[entity_list[a].entity_y][entity_list[a].entity_x] = 0
                entity_list[a].entity_x--
            }else{
               properties[entity_list[a].entity_id].direction = 'standing' 
            }
        }
        if(properties[entity_list[a].entity_id].direction == 'right'){
            if(entity_list[a].entity_x==29){
                wall_map[entity_list[a].entity_y][entity_list[a].entity_x] = 0
                entity_list[a].entity_x = 0
                wall_map[entity_list[a].entity_y][entity_list[a].entity_x] = entity_list[a].entity_id
            }else if(wall_map[entity_list[a].entity_y][entity_list[a].entity_x+1] == 0){
                wall_map[entity_list[a].entity_y][entity_list[a].entity_x+1] = entity_list[a].entity_id
                wall_map[entity_list[a].entity_y][entity_list[a].entity_x] = 0
                entity_list[a].entity_x++
            }else{
               properties[entity_list[a].entity_id].direction = 'standing' 
            }
        }
    }, speed)
}


