input.onButtonPressed(Button.A, function () {
    catcher.change(LedSpriteProperty.Y, -1)
})
input.onGesture(Gesture.TiltLeft, function () {
    catcher.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    catcher.change(LedSpriteProperty.Y, 1)
})
input.onGesture(Gesture.TiltRight, function () {
    catcher.change(LedSpriteProperty.X, 1)
})
let catcher: game.LedSprite = null
basic.showNumber(3)
basic.showNumber(2)
basic.showNumber(1)
basic.showString("go!")
catcher = game.createSprite(2, 2)
let apple = game.createSprite(0, randint(0, 10))
basic.forever(function () {
    if (catcher.isTouching(apple)) {
        game.addScore(1)
        apple.delete()
        apple = game.createSprite(randint(0, 2), randint(0, 2))
    } else {
        basic.pause(4000)
        if (!(catcher.isTouching(apple))) {
            game.gameOver()
        }
    }
})
