let warriors = [
{ id: "W001", name: "Musashi", class: "Samurai", attack: 85, defense: 60 },
{ id: "W002", name: "Ragnar", class: "Viking", attack: 92, defense: 70 },
{ id: "W003", name: "Spartacus", class: "Gladiator", attack: 80, defense: 65 },
{ id: "W004", name: "Lancelot", class: "Knight", attack: 75, defense: 85 },
{ id: "W005", name: "Leonidas", class: "Spartan", attack: 88, defense: 72 }
];

//case 1
const displayWarriors =(warriors)=>{
    warriors.forEach(ol=>{
        console.table(ol);
    });
};

//case 2
const addWarriors=(warriors)=>{
    let idWarrios=prompt("Nhập ID mới:");
    let checkId=warriors.find(ol=>ol.id==idWarrios);
    if (checkId) {
        alert("ID đã tồn tại");
        return;
    };
    let nameWarriors=prompt("Nhập tên chiến binh mới");
    let checkName=warriors.find(ol=>ol.name.toLowerCase()==nameWarriors.toLowerCase().trim());
    if (checkName) {
        alert("Tên chiến binh đã có trong guild");
        return;
    };
    let classWarroirs = prompt("Nhập lớp chiến binh ('Samurai', 'Viking', 'Gladiator', 'Ninja', 'Knight', 'Spartan'):");
    let validClasses = ["Samurai", "Viking", "Gladiator", "Ninja", "Knight", "Spartan"];
    
    if (!validClasses.includes(classWarroirs)) {
        alert("Lớp chiến binh không hợp lệ");
        return;
    };
    
    let attackWarriors=+prompt("Nhập chỉ số tấn công");
    if (attackWarriors<1 || attackWarriors>100) {
        alert("Chỉ số tấn công không hợp lệ");
        return;
    };
    let defenseWarriors=+prompt("Nhập chỉ số  phòng thủ:");
    if (defenseWarriors<0) {
        alert("Chỉ số tấn công không hợp lệ");
        return;
    };
    
    let newWarrios={
        idWarrios,
        nameWarriors,
        classWarroirs,
        attackWarriors,
        defenseWarriors,
    };
    warriors.push(newWarrios);
    
};

const deleteWariors=(warriors)=>{
    let nameWarriors=prompt("Nhập tên chiến binh cần xóa");
    let checkName=warriors.findIndex(ol=>ol.name.toLowerCase()==nameWarriors.toLowerCase().trim());
    if (checkName===-1) {
        console.log(`Tên chiến binh ${nameWarriors}không có trong guild`);
        return;
    };
    let confirm=prompt("Xác nhận xóa (yes/no)");
    if (confirm.toLowerCase()=="yes") {
        console.log(` Xóa tên chiến binh ${nameWarriors} thành công`);
        warriors.splice(checkName,1);
    }else if(confirm.toLowerCase()=="no"){
        console.log("Đã hủy thao tác xóa");
        
    };
};

const updateWarriors=(warriors)=>{
    let nameWarriors=prompt("Nhập tên chiến binh cần cập nhật:");
    let checkName=warriors.findIndex(ol=>ol.name.toLowerCase()==nameWarriors.toLowerCase().trim());
    if (checkName===-1) {
        console.log(`Tên chiến binh ${nameWarriors}không có trong guild`);
        return;
    };
    let attackWarriors=+prompt("Nhập chỉ số tấn công mới");
    if (attackWarriors<1 || attackWarriors>100) {
        alert("Chỉ số tấn công không hợp lệ");
        return;
    };
    let defenseWarriors=+prompt("Nhập chỉ số phòng thủ mới:");
    if (defenseWarriors<0) {
        alert("Chỉ số tấn công không hợp lệ");
        return;
    };
    warriors[checkName].attack=attackWarriors;
    warriors[checkName].defense=defenseWarriors;
    console.log(`Đã cập nhật chiến binh:${nameWarriors} thành công`);
    
};

const findWarriors = (warriors)=>{
    let caseSearch=prompt("Tìm kiếm chiến binh theo (name/class):");
    if (caseSearch=="name") {
        let nameWarriors=prompt("Nhập tên chiến binh:");
        let checkName=warriors.findIndex(ol=>ol.name.toLowerCase()==nameWarriors.toLowerCase().trim());
        if (checkName===-1) {
        console.log(`Không tìm thấy tên chiến binh nào tên ${nameWarriors}`);
        return;
        }else{
            console.log(`warriors[checkName]`);
        }
    }else if(caseSearch=="class"){
        let searchClass=prompt("Nhập lớp chiến binh:");
        let result = warriors.filter(
            ol => ol.class.toLowerCase() == searchClass.toLowerCase().trim()
        );

        if (result.length === 0) {
            console.log(`Không có chiến binh nào thuộc lớp ${searchClass}`);
        } else {
            console.log(result);
        }
        
    }
};

const totalAttackAnDefense = (warriors) =>{
    let totalDefense=warriors.reduce((acc,cur)=>{
        return acc + cur.defense;
    },0);
    let totalAttack=warriors.reduce((acc,cur)=>{
        return acc+ cur.attack;
    },0);
    console.log(`Tổng sức mạnh guild hiện tại: Tổng attack: ${totalAttack} | Tổng defense: ${totalDefense}`);
    
};

const sortByElement=(warriors)=>{
    let sortByAttack=warriors.slice().sort((a,b)=>a.attack-b.attack);
    let sortByDefense=warriors.slice().sort((a,b)=>a.defense-b.defense);
    console.log(`Danh sách sắp xếp theo attack:`);
    sortByAttack.forEach(ol=>{
        console.log(ol);
    });
    console.log("Danh sách sắp xếp theo defense:");
    
    sortByDefense.forEach(ol=>{
        console.log(ol);
    });
};

const classCoverageCheck = (warriors) => {
    let classCount = {};
    warriors.forEach(ol => {
        if (classCount[ol.class]) {
            classCount[ol.class]++;
        } else {
            classCount[ol.class] = 1;
        }
    });
    console.log("Tất cả class có trong guild:");

    let totalWarriors = warriors.length;
    let totalClasses = Object.keys(classCount).length;

    for (let key in classCount) {
        console.log(`- ${key}: ${classCount[key]}`);

        if (classCount[key] / totalWarriors >= 0.5) {
            console.log(`Cảnh báo: Guild thiên về class ${key} quá nhiều (${classCount[key]} chiến binh), dễ bị khắc chế bởi các class đối lập!`);
        }
    }
    if (totalClasses < 3) {
        console.log("Guild thiếu đa dạng class! Nên tuyển thêm các class khác để cân bằng đội hình.");
    } 
    else if (totalClasses >= 4) {
        console.log("Guild khá cân bằng về class! Coverage tốt, sẵn sàng cho trận chiến lớn.");
    }
};


let choice;
do {
    choice=+prompt(`
==========================================        
    ANCIENT WARRIORS GUILD - QUẢN LÝ GUILD
==========================================        
1. Hiển thị danh sách chiến binh hiện tại
2. Thêm chiến binh mới
3. Xóa chiến binh
4. Cập nhật thông tin chiến binh
5. Tìm kiếm chiến binh (theo tên hoac class)
6. Tính tổng sức mạnh guild (attack + defense)
7. Sắp xếp danh sách theo attack
8. Kiểm tra độ cân bằng guild theo class
9. Mô phỏng trận chiến 1v1
0. Thoát chương trình  
==========================================        

Nhập lựa chọn của bạn (1-9):
        `);
    switch (choice) {
        case 1:
            displayWarriors(warriors);
            break;
        case 2:
            addWarriors(warriors);
            break;
        case 3:
            deleteWariors(warriors);
            break;
        case 4:
            updateWarriors(warriors);
            break;
        case 5:
            findWarriors(warriors);
            break;
        case 6:
            totalAttackAnDefense(warriors);
            break;
        case 7:
            sortByElement(warriors);
            break;
        case 8:
            classCoverageCheck(warriors);
            break;
        case 9:
            
            break;
        case 0:
            
            break;
    
        default:
            break;
    }
} while (choice!==0);