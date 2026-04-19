class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;
        
        this.leftArmX = 200;
        this.leftArmY = 400;

        this.rightArmX = 400;
        this.rightArmY = 400;

        this.hornLX = 250;
        this.hornLY = 280;

        this.hornRX = 350;
        this.hornRY = 280;

        this.eyeX = 300;
        this.eyeY = 325;

        this.mouthSmileX = 300;
        this.mouthSmileY = 385;

        this.mouthFangsX = 300;
        this.mouthFangsY = 375;

        this.leftLegX = 250;
        this.leftLegY = 500;

        this.rightLegX = 350;
        this.rightLegY = 500;

        this.aKey = null;
        this.dKey = null;
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my;   // create an alias to this.my for readability

        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_redD.png");

        my.sprite.armL = this.add.sprite(this.leftArmX, this.leftArmY, "monsterParts", "arm_redA.png")
        my.sprite.armR = this.add.sprite(this.rightArmX, this.rightArmY, "monsterParts", "arm_redA.png")
        my.sprite.armL.flipX = true;

        my.sprite.hornL = this.add.sprite(this.hornLX, this.hornLY, "monsterParts", "detail_red_horn_large.png")
        my.sprite.hornR = this.add.sprite(this.hornRX, this.hornRY, "monsterParts", "detail_red_horn_large.png")
        my.sprite.hornL.flipX = true;

        my.sprite.eye = this.add.sprite(this.eyeX, this.eyeY, "monsterParts", "eye_psycho_dark.png");

        my.sprite.legL = this.add.sprite(this.leftLegX, this.leftLegY, "monsterParts", "leg_redA.png")
        my.sprite.legR = this.add.sprite(this.rightLegX, this.rightLegY, "monsterParts", "leg_redA.png")
        my.sprite.legL.flipX = true;

        my.sprite.mouthSmile = this.add.sprite(this.mouthSmileX, this.mouthSmileY, "monsterParts", "mouthB.png");
        my.sprite.mouthFangs = this.add.sprite(this.mouthFangsX, this.mouthFangsY, "monsterParts", "mouth_closed_fangs.png");
        my.sprite.mouthFangs.visible = false;


        let sKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        sKey.on('down', (key, event) => {
            my.sprite.mouthSmile.visible = true;
            my.sprite.mouthFangs.visible = false;
	    });

        let fKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);
        fKey.on('down', (key, event) => {
            my.sprite.mouthSmile.visible = false;
            my.sprite.mouthFangs.visible = true;
	    });

        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    }

    update() {
        let my = this.my;    // create an alias to this.my for readability
        if (this.dKey.isDown) {
            my.sprite.body.x += 1;
            
            my.sprite.armL.x += 1;

            my.sprite.armR.x += 1;

            my.sprite.hornL.x += 1;

            my.sprite.hornR.x += 1;

            my.sprite.eye.x += 1;

            my.sprite.mouthSmile.x += 1;

            my.sprite.mouthFangs.x += 1;

            my.sprite.legL.x += 1;

            my.sprite.legR.x += 1;
        } else if (this.aKey.isDown) {
            my.sprite.body.x -= 1;
            
            my.sprite.armL.x -= 1;

            my.sprite.armR.x -= 1;

            my.sprite.hornL.x -= 1;

            my.sprite.hornR.x -= 1;

            my.sprite.eye.x -= 1;

            my.sprite.mouthSmile.x -= 1;

            my.sprite.mouthFangs.x -= 1;

            my.sprite.legL.x -= 1;

            my.sprite.legR.x -= 1;
        }
    }

}