loadData();
$("#AddBtn").click(function(){
    $("#StudentModal").modal("show")
})
let btnAction="Insert"

$("#StudentForm").submit(function registerStudent(event){
    event.preventDefault();

    let form_data= new FormData($("#StudentForm")[0]);
    if(btnAction=="Insert"){
        form_data.append("action", "registerStudent");
    }else{
        form_data.append("action", "UpadteStudent");
    }
    $.ajax({
        method: "POST",
        dataType: "JSON",
        url: "api.php",
        data: form_data,
        contentType: false,
        processData: false,
        success: function(data){
            $("#StudentForm")[0].reset();
            if(btnAction=="Insert"){
            Swal.fire({
            icon: "success",
            title: "Registered!",
            text: "Student has been registered successfully.",
            showConfirmButton: false,
            timer: 1500
        });
        loadData();
    }else{
         Swal.fire({
                icon: "info",
                title: "Updated!",
                text: "Student data updated successfully.",
                showConfirmButton: false,
                timer: 1500
            });
    }
        },
        error: function(data){
            console.log(data)
        }
    })
})

function loadData(){
    $("#StudentTable tbody").html("")
    let sendingData={
        "action": "readAll",
    }
    $.ajax({
        method: "POST",
        dataType: "JSON",
        url: "api.php",
        data: sendingData,
        success: function(data){
            let Status= data.Status;
            let response= data.data;
            console.log(response)
            let tr= "";
            if(Status){
                response.forEach(item => {
                    tr+= "<tr>"
                    for(let i in item){

                        tr+= `<td>${item[i]}</td>`
                    }
                    tr+= `<td><a class="btn btn-info update_info" update_id=${item['id']}><i class="fas fa-pencil"></i></a>
                    <a class="btn btn-danger delete_info" delete_id=${item['id']}><i class="fas fa-trash"></i></a>
                    </td>`
                    tr+= "</tr>"
                });
                $("#StudentTable tbody").append(tr)
            }
        },
        error: function(data){
            console.log(data.Status)
        }
    })
}
function fetchStudent(id){
    let sendingData={
        "action": "readStudentInfo",
        "StudentId": id
    }
    $.ajax({
        method: "POST",
        dataType: "JSON",
        url: "api.php",
        data: sendingData,
        success: function(data){
            let Status= data.Status;
            let response= data.data;
            if(Status){
                $("#StudentId").val(response[0].id);
                $("#StudentName").val(response[0].name);
                $("#StudentClass").val(response[0].class);
                btnAction="Update";
                $("#StudentModal").modal("show");
                loadData();
                
            }
        },
        error: function(data){
            console.log(data.Status)
        }
    })
}

function deleteStudent(id){
    let sendingData={
        "action": "deleteStudent",
        "StudentId": id
    }
    $.ajax({
        method: "POST",
        dataType: "JSON",
        url: "api.php",
        data: sendingData,
        success: function(data){
            let Status= data.Status;
            let response= data.data;
            console.log(response)
            if(Status){
                Swal.fire({
                icon: "warning",
                title: "Deleted!",
                text: data.data,
                showConfirmButton: false,
                timer: 1500
            });

                loadData();
            }
        },
        error: function(data){
            console.log(data.Status)
        }
    })
}


$("#StudentTable tbody").on("click","a.update_info",function(){
    let id= $(this).attr("update_id");
    fetchStudent(id)
})

$("#StudentTable tbody").on("click","a.delete_info",function(){
    let id= $(this).attr("delete_id");
    if(confirm("Mahubtaa Inaad tireyso Ardeygaan")){
        deleteStudent(id)
    }
})