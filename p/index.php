<!DOCTYPE html>
<html lang="en">

<head>
    <title>Apinex</title>

    <!-- All CSS -->
    <link rel="stylesheet" href="../css/import-all-index.css">
    <!-- struct -->
    <link rel="stylesheet" href="../css/struct/index-struct.css">
    <!-- clear  -->
    <link rel="stylesheet" href="../css/clear/clear-index-formatting.css">
    
    <!-- js -->
    <!-- cookie-->
    <script src="../js/cookies.js"></script>
    <!-- cart -->
    <script src="../js/cart-icon.js"></script>
    
</head>

<body>
    <section id="navbar" style="position: fixed; top: 0; width: 100%; z-index: 2;"> 
    <?php require '../s/navbar.php' ?>
    </section>
    <div>
        <section id="welcome">
        <?php require '../s/welcome.php' ?>
        </section>

        <section id="services" style="background-color: #F4F5FF;"> 
         <?php require '../s/services.php' ?>
        </section>

        <section id="about" style="background-color: #F4F5FF;"> 
         <?php require '../s/about.php' ?>
        </section>
        
        <section id="contact"  style="background-color: #F8F8F8;"> 
        <?php require '../s/contact.php' ?>
        </section>
        
        <section id="footer"  style=" background-color: #F4F5FF;"> 
        <?php require '../s/footer.php' ?>
        </section>
        <section id="chatbox">
        <?php require '../s/chatbox.php' ?>
        </section>

    </div>

</body>


</html>