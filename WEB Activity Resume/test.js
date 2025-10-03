
let packages = [{"ID":101, "Destination":"Catarman", "Weight":1.8,  "Status":"Pending"},
                {"ID":102, "Destination":"Calbayog", "Weight":4,    "Status":"Delivered"},
                {"ID":103, "Destination":"Allen",    "Weight":5.5,  "Status":"On The Way"},
                {"ID":104, "Destination":"Catarman", "Weight":10.5, "Status":"Delivered"},
                {"ID":105, "Destination":"Allen",    "Weight":1.8,  "Status":"Pending"},
                {"ID":103, "Destination":"Catarman", "Weight":15,   "Status":"On The Way"}
];

function PackageWeight(package){
    var total = 0
    for (let i = 0; i<package.length; i++){
        total = total + package[i].Weight; 
    }
    return total;

}

function FilterStatus(package){
    for (let i = 0; i<package.length; i++){
         if (package[i].Status == "Delivered"){
            console.log(package[i]);
        }
    }
    for (let i = 0; i<package.length; i++){
         if (package[i].Status == "On The Way"){
            console.log(package[i]);
        }
    }
    for (let i = 0; i<package.length; i++){
         if (package[i].Status == "Pending"){
            console.log(package[i]);
        }
    }
    
}
function HeavyWeight(package){
    let Heaviest = package[0];
    for (let i = 0; i < package.length; i++){
        if (package[i].Weight > Heaviest.Weight){
            Heaviest = package[i];
        }
    }
    console.log(Heaviest);
}
function Destination(package){
    let group = {};
    for (let i=0; i<package.length; i++){
        var places = package[i].Destination;
        if(!group[places]){
            group[places] = [];
        }
        group[places].push(package[i]);
    }
    return group;

}
function Main(package){
    console.log(PackageWeight(packages));
    console.log(FilterStatus(packages));
    console.log(HeavyWeight(packages));
    console.log(Destination(packages));
}

Main(packages);