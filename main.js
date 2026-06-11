var back = createSprite(200, 200);
back.setAnimation("tree_island_1");
var berry = createSprite(50, 350);
berry.setAnimation("gamefood01_1");
berry.scale = 0.1;
var toucan = createSprite(50, 50);
toucan.setAnimation("toucan_1_copy_1");
toucan.scale = 0.25;
var bird = createSprite(350, 230);
bird.setAnimation("birdside_12_1");
bird.scale = 0.15;
function draw() {
  if (keyDown("right")) {
    toucan.x = toucan.x + 5;
    toucan.setAnimation("toucan_1_copy_1");
  }
  if (keyDown("left")) {
    toucan.x = toucan.x + -5;
    toucan.setAnimation("toucan_1_copy_1_copy_1");
  }
  if (keyDown("up")) {
    toucan.y = toucan.y + -5;
  }
  if (keyDown("down")) {
    toucan.y = toucan.y + 5;
  }
  if (toucan.isTouching(bird)) {
    bird.visible = false;
  }
  if (toucan.isTouching(berry)) {
    berry.visible = false;
  }
  while ((keyDown("space"))) {
    if (toucan.isTouching(bird && berry)) {
      sprite.setAnimation("animation_1");
    }
  }
  drawSprites();
  fill("yellow");
  stroke("orange");
  strokeWeight(10);
  ellipse(400, 0, 150, 150);
}
