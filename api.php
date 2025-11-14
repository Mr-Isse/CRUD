<?php
header("Content-type: application/json");
include("connection.php");

$action= $_POST["action"];
function readAll($connectionDB){
    $data= array();
    $message= array();

    $query= "SELECT * FROM student";

    $result= $connectionDB->query($query);
    if($result){
        while($row= $result->fetch_assoc()){
            $data[]=$row;
        }
        $message= array("Status"=> true, "data"=> $data);
    }else{
        $message= array("Status"=> false,"data"=> $connectionDB->error );
    }
    echo json_encode($message);
}



function readStudentInfo($connectionDB){
    $data= array();
    $message= array();
    $StudentId= $_POST["StudentId"];
    $query= "SELECT * FROM student WHERE id= '$StudentId'";

    $result= $connectionDB->query($query);
    if($result){
        while($row= $result->fetch_assoc()){
            $data[]=$row;
        }
        $message= array("Status"=> true, "data"=> $data);
    }else{
        $message= array("Status"=> false,"data"=> $connectionDB->error );
    }
    echo json_encode($message);
}




function registerStudent($connectionDB){
    $data= array();
    $StudentId= $_POST["StudentId"];
    $StudentName= $_POST["StudentName"];
    $StudentClass= $_POST["StudentClass"];

    $query= "INSERT INTO student(id,name,class) VALUES ('$StudentId','$StudentName', '$StudentClass')";
    $result= $connectionDB->query($query);
    if($result){
        $data= array("Status"=> true, "data"=> "Register Successfully");
    }else{
        $data= array("Status"=> false,"data"=> $connectionDB->error );
    }
    echo json_encode($data);
}

function UpadteStudent($connectionDB){
    $data= array();
    $StudentId= $_POST["StudentId"];
    $StudentName= $_POST["StudentName"];
    $StudentClass= $_POST["StudentClass"];

    $query= "UPDATE student set name= '$StudentName', class='$StudentClass' WHERE id= '$StudentId'";
    $result= $connectionDB->query($query);
    if($result){
        $data= array("Status"=> true, "data"=> "Upadted Successfully");
    }else{
        $data= array("Status"=> false,"data"=> $connectionDB->error );
    }
    echo json_encode($data);
}
function deleteStudent($connectionDB){
    $data= array();
    $StudentId= $_POST["StudentId"];
    $query= "DELETE  FROM student WHERE id='$StudentId'";
    $result= $connectionDB->query($query);
    if($result){
        $data= array("Status"=> true, "data"=> "Deleted Successfully");
    }else{
        $data= array("Status"=> false,"data"=> $connectionDB->error );
    }
    echo json_encode($data);
}

if(isset($action)){
    $action($connectionDB);
}




?>