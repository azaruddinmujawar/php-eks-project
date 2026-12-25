<?php
$server_name = "localhost";
$username = "u679451383_admin_contact";
$password ="Apinex@12345";
$database = "u679451383_contact_enq";

$conn = mysqli_connect($server_name,$username,$password,$database);
if(!$conn)
{
    die("connection failed:" . mysqli_connect_error());
}

if (isset($_POST['save']))
{
    $first_name = $_POST['first_name'];
    $last_name = $_POST['last_name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    $message = $_POST['message'];

    $sql_query = "INSERT INTO enquiry(first_name ,last_name,email,phone,message)
    VALUES ('  $first_name ','$last_name',' $email','  $phone',' $message')";
    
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








