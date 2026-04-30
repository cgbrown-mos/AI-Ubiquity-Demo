<?php
    if(!empty($_POST['analytics']) and !empty($_POST['uid'])){
        $path = "user/";
        $uid = $_POST['uid'];
        $analytics = $_POST['analytics'];
        $fname = $path . $uid . ".txt";//generates random name

        $dirname = dirname($fname);
        if (!is_dir($dirname)) {
            mkdir($dirname, 0755, true);
        }

        $file = fopen($fname, 'w');//creates new file
        fwrite($file, $analytics);
        fclose($file);
    }
?>