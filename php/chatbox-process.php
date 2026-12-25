<?php
$server_name = "localhost";
$username = "u679451383_admin_chat";
$password ="Apinex@12345";
$database = "u679451383_chat_box";

$conn = mysqli_connect($server_name,$username,$password,$database);
if(!$conn)
{
  die("connection failed:" . mysqli_connect_error());
}

if (isset($_POST['save']))
{
    $Name = $_POST['Name'];
    $phone = $_POST['phone'];
    $email = $_POST['email'];
    $message = $_POST['message'];

    $sql_query = "INSERT INTO chat( Name, phone, email, message)
    VALUES ('$Name',' $phone','$email',' $message')";
    
    if (mysqli_query($conn,$sql_query))
    {
        echo "new details entry inserts successfully";
    }


    else 
    {
        echo "error:" . $sql ."". mysqli_error($conn);
    }
    mysqli_close($conn);

}

?>