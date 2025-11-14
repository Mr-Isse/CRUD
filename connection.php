<?php

$connectionDB=new mysqli("localhost","root", "","mydb");

if($connectionDB->connect_error){
    echo $connectionDB->error;
}
?>