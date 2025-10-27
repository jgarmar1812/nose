namespace SpriteKind {
    export const victoria = SpriteKind.create()
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.ay = -300
    pause(500)
    mySprite.ay = 300
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.victoria, function (sprite, otherSprite) {
    game.gameOver(true)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.hazardLava1, function (sprite, location) {
    pause(200)
    game.gameOver(false)
    game.setGameOverPlayable(false, music.melodyPlayable(music.baDing), false)
})
let mySprite: Sprite = null
game.showLongText("No espamees mucho y llega a mi pokeball", DialogLayout.Bottom)
scene.setBackgroundColor(1)
tiles.setCurrentTilemap(tilemap`nivel0`)
info.setLife(3)
mySprite = sprites.create(assets.image`miImagen0`, SpriteKind.Player)
controller.moveSprite(mySprite, 100, 0)
scene.cameraFollowSprite(mySprite)
tiles.placeOnTile(mySprite, tiles.getTileLocation(1, 40))
mySprite.ay = 300
let estrella = sprites.create(assets.image`miImagen1`, SpriteKind.victoria)
tiles.placeOnTile(estrella, tiles.getTileLocation(98, 4))
game.setGameOverMessage(true, "LO LOGRASTE AUTISTA VETE  ")
