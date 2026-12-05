# Ex07 Smiley Drawing using HTML5 Canvas
## Date:05/12/26
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Simple Drawing App</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Simple Drawing App</h1>

  <div class="toolbar">
    <button id="penBtn" class="active">Pen</button>
    <button id="eraserBtn">Eraser</button>

    <label>Color
      <input type="color" id="colorPicker" value="#000000">
    </label>

    <label>Size
      <input type="range" id="sizeSlider" min="1" max="40" value="5">
      <span id="sizeLabel">5</span>
    </label>

    <button id="clearBtn">Clear</button>
    <button id="saveBtn">Save PNG</button>
  </div>

  <canvas id="canvas" width="900" height="500"></canvas>

  <script src="script.js"></script>
</body>
</html>




```


## OUTPUT
![alt text](<Screenshot 2026-12-05 104951.png>)
![alt text](<Screenshot 2026-12-05 104946.png>)

## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
