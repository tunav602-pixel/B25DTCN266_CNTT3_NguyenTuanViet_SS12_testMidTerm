let warriors = [
{ id: "wee1", name: "Musashi", class: "Samurai", attack: 85, defense: 60 },
{ id: "W002", name: "Ragnar", class: "Viking", attack: 92, defense: 70 },
{ id: "W003", name: "Spartacus", class: "Gladiator", attack: 80, defense: 65 },
{ id: "We04", name: "Lancelot", class: "Knight", attack: 75, defense: 85 },
{ id: "wees", name: "Leonidas", class: "Spartan", attack: 88, defense: 72 },
];

//Hiển thị danh sách chiến binh hiện tại
const readWarriors = (listWarriors) => {
    listWarriors.forEach((sicula) => {
        console.table(sicula);
    });
};

//Thêm chiến binh mới
const createWarrior = (listWarriors) =>{
     let newID = Date.now();
     newID != listWarriors.id ? console.log(`Thêm id thành công`) : console.log(`Ê lỗi rồi! Cấy nớ có của ngài khác rồi`);
     
     let newName = prompt(`Nhập tên đi mom: `);
     const checkName = listWarriors.find(sicula => sicula.name.toLowerCase() == newName.toLowerCase().trim());
     if(checkName){
        console.log(`Tên đã có trong guild`);
        return;
     }else{
        console.log(`Tên đã thêm thành công`);  
     }

     let newAttack = +prompt(`Nhập số lượt attack`); 
     if(newAttack > 0 && newAttack < 100){
        console.log(`OK! Ngon rồi đó`);
     }else{
        console.log(`Chỉ số tấn công không hợp lệ`);
     }

     let newDefense = +prompt(`Nhập số defense cho warrior mới:`);
     if(newDefense >= 0){
        console.log(`OK! Đạ thêm`);
     }else{
        console.log(`Không thọa mạn`);
     }

     let newClass = prompt(`Ê nhập cờ lát i ('Samurai', 'Viking', 'Gladiator', 'Ninja', 'Knight', 'Spartan')`);
     if(newClass == "Samurai" || newClass == "Viking" || newClass == "Gladiator" || newClass == "Ninja" || newClass == "Knight" || newClass == "Spartan" ){
        console.log(`Đạ thêm`);
     }else{
        console.log(`Lậy lỗi r! Mần lại i`);
     }

     listWarriors.push({
        id: newID, name: newName, class: newClass, attack: newAttack, defense: newDefense
     });
     
};

//Xóa chiến binh
const deleteWarrior = (findName, listWarriors) => {
    const lookName = listWarriors.findIndex(sicula => sicula.name.toLowerCase() == findName.toLowerCase().trim());
    if(lookName == -1){
        console.log(`Không tìm thấy tên cần xóa`);
    }else{
        let confirm = prompt(`Bạn có chắc là muốn xóa không (yes/no): `);
        confirm.toLowerCase().trim();
        if(confirm == "yes"){
            listWarriors.splice(lookName, 1);
            console.log(`Đã xóa chiến binh ${lookName} thành công`);
        }else if (confirm =="no") {
            console.log(`Đã hủy thao tác xóa`);
            return;
        }else{
            console.log(`Tao dạy mày như nào hả! Nhập lại đi`);    
        }
    }
};

//Cập nhật chiến binh
const updateWarriors = (lookName , listWarriors) => {
    const index = listWarriors.findIndex(nameWarrior => nameWarrior.name.toLowerCase() == lookName.toLowerCase().trim());

    if(index === -1){
        console.log(`Chiến binh tên ${lookName} không có trong guild`);
    }else{
        let updateAttack = +prompt("Chỉ số tấn công mới là: ");
        if(updateAttack < 0 || updateAttack > 100){
            console.log(`Nhập sai rồi`);
        }
        let updateDefense = +prompt("Nhập chỉ số defense mới đi: ");
        if(updateDefense < 0){
            console.log(`Nhập sai rồi`);
        }

        listWarriors[index].attack = updateAttack;
        listWarriors[index].defense = updateDefense;
        console.log(`Đã cập nhật chiến binh ${lookName}`);
        
}
};

//Tìm kiếm chiến binh
const convertWarriors = (listWarriors) => {
    let choose = +prompt(`Tìm kiếm chiến binh theo 
                           1. Tên
                           2. Class
                           Mời bạn nhập lựa chọn của mình: `);
    
    if(choose == 1){
        let convertName = prompt(`Nhập tên muốn tìm: `);
        const uhaha = convertName.toLowerCase().trim();

        const index_2 = listWarriors.findIndex(matcha => matcha.name.toLowerCase() == uhaha);
        if(index_2 != -1){
            console.log(`Chiễn binh ${listWarriors[index_2].name}, Class ${listWarriors[index_2].class}, Attack: ${listWarriors[index_2].attack}, Defense: ${listWarriors[index_2].defense}`);
        }else{
            console.log(`Không tìm tháy tên muốn tìm`);
            
        }
    }else if (choose == 2){
        let convertClass = prompt("Nhập nhóm class mà bạn muốn tìm: ");
        const ahihi = convertClass.toLowerCase().trim();
        const listConvertClass = listWarriors.filter(cow => cow.class == ahihi);
        console.log(`${listConvertClass.name} - ${listConvertClass.attack} - ${listConvertClass.defense}`);
    }
};

//Tính tổng sức mạnh guild
const totalPower = (listWarriors) => {
    const totalAttack = listWarriors.reduce((acc, curr) => {
        return acc + curr.attack;
    },0);

    const totalDefense = listWarriors.reduce((acc, curr) => {
        return acc + curr.defense;
    },0);

    console.log(`Tổng sức mạnh hiện tại: Tổng attack: ${totalAttack} | Tổng defense: ${totalDefense}`);
    
};

//Sắp xếp guild theo chỉ số
const mixSort = (listWarriors) => {
    const growUp = listWarriors.sort((a, b) => a.attack - b.attack);
    console.log(`Danh sách tăng dần là: `);
    console.log(growUp);
    
    
    const decrease = listWarriors.sort((a, b) => b.defense - a.defense);
    console.log(`Danh sách giảm dần là: `);
    console.log(decrease);
    

};
//Kiểm tra độ cân bằng guild theo class
//Mô phỏng trân chiến 1 vs 1
let choice;
const displayMenu = () =>{
        choice = +prompt(`
        =========================================
        ANCIENT WARRIORS GUILD - QUẢN LÝ GUILD
        =========================================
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

        Ê! Hãy nhập cái muốn làm đi:
            `);
};

do{
    displayMenu();
    switch (choice) {
        case 1:
            readWarriors(warriors);
            break;
        
        case 2:
            createWarrior(warriors);
            break;

        case 3:
            let findName = prompt(`Nhập tên chiến binh cần xóa: `);
            deleteWarrior(findName, warriors);
            break;

        case 4:
            let lookName = prompt("Nhập tên cần cập nhật: ");
            lookName.toLowerCase().trim();
            updateWarriors()
            break;

        case 5:
            convertWarriors(warriors);
            break;

        case 6:
            mixSort(warriors);
            break;

        case 7:
            
            break;

        case 8:
            
            break;

        case 9:
            
            break;

        case 0:
            
            break;
        default:
            break;
    }
}while(choice != 0);