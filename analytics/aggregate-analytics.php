<?php
    if(!empty($_POST['path']) and !empty($_POST['uid'])){
        $path = $_POST['path'];
        $uid = $_POST['uid'];
        $fname = $path . $uid . ".txt";

        $dirname = dirname($fname);
        if (!is_dir($dirname)) {
            mkdir($dirname, 0755, true);
        }
        
        $file = fopen($fname, 'w');
        fwrite($file, null);
        fclose($file);
    }
?>