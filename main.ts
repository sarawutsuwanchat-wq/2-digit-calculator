let A = 0
let B = 0
let c = 0
let d = 0
let e = 0
let F = 0
input.onButtonPressed(Button.AB, function () {
	
})
basic.forever(function () {
    A = 0
    B = 0
    c = 0
    d = 0
    e = 0
    F = 0
    if (A < 100) {
        while (e > -1) {
            if (input.buttonIsPressed(Button.A)) {
                A += 1
                basic.showNumber(A)
            }
            if (input.buttonIsPressed(Button.B)) {
                A += 10
                basic.showNumber(A)
            }
            if (input.logoIsPressed()) {
                e = 1
                c = A
                A = 0
                while (false) {
                    if (input.logoIsPressed() || 0 > e) {
                        basic.showLeds(`
                            . . # . .
                            . . # . .
                            # # # # #
                            . . # . .
                            . . # . .
                            `)
                        e = 2
                        basic.pause(3000)
                        if (input.logoIsPressed() || e > 1) {
                            basic.showLeds(`
                                . . . . .
                                . . . . .
                                # # # # #
                                . . . . .
                                . . . . .
                                `)
                            e = 3
                            if (input.logoIsPressed() || e > 2) {
                                basic.showLeds(`
                                    # . . . #
                                    . # . # .
                                    . . # . .
                                    . # . # .
                                    # . . . #
                                    `)
                                e = 4
                                if (input.logoIsPressed() || e > 3) {
                                    basic.showLeds(`
                                        . . # . .
                                        . . . . .
                                        # # # # #
                                        . . . . .
                                        . . # . .
                                        `)
                                    e = 5
                                    if (input.logoIsPressed()) {
                                        e = 1
                                    }
                                    if (input.buttonIsPressed(Button.B)) {
                                        F = e
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    } else {
        A = 0
    }
})
