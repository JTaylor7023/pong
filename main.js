/// Phaser 3 Pong Game (Final Working Version)

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  backgroundColor: '#000',
  physics: {
    default: 'arcade',
    arcade: {
      debug: false,
    },
  },
  scene: { preload, create, update },
}

let player, cpu, ball
let cursors
let playerScore = 0
let cpuScore = 0
let playerText, cpuText

new Phaser.Game(config)

function preload() {}

function create() {
  // Paddles
  player = this.add.rectangle(30, 300, 20, 100, 0xffffff)
  cpu = this.add.rectangle(770, 300, 20, 100, 0xffffff)
  ball = this.add.rectangle(400, 300, 20, 20, 0xffffff)

  this.physics.add.existing(player, false)
  this.physics.add.existing(cpu, false)
  this.physics.add.existing(ball, false)

  player.body.immovable = true
  cpu.body.immovable = true

  // Ball physics
  ball.body.setBounce(1, 1)
  ball.body.setCollideWorldBounds(true)
  ball.body.onWorldBounds = true

  // Detect scoring on left/right edges
  this.physics.world.on('worldbounds', (body, up, down, left, right) => {
    if (body.gameObject === ball) {
      if (left) {
        cpuScore++
        cpuText.setText(cpuScore)
        resetBall()
      }

      if (right) {
        playerScore++
        playerText.setText(playerScore)
        resetBall()
      }
    }
  })

  // Score text
  playerText = this.add.text(300, 50, '0', {
    fontSize: 48,
    color: '#fff',
  })
  cpuText = this.add.text(460, 50, '0', {
    fontSize: 48,
    color: '#fff',
  })

  cursors = this.input.keyboard.createCursorKeys()

  // Paddle collisions
  this.physics.add.collider(ball, player)
  this.physics.add.collider(ball, cpu)

  resetBall()
}

function update() {
  // Player movement
  if (cursors.up.isDown) player.y -= 5
  if (cursors.down.isDown) player.y += 5

  // CPU simple AI
  if (ball.y < cpu.y - 10) cpu.y -= 3
  else if (ball.y > cpu.y + 10) cpu.y += 3
}

function resetBall() {
  ball.x = 400
  ball.y = 300

  const speedX = Phaser.Math.Between(150, 200) * (Math.random() > 0.5 ? 1 : -1)
  const speedY = Phaser.Math.Between(150, 200) * (Math.random() > 0.5 ? 1 : -1)

  ball.body.setVelocity(speedX, speedY)
}
