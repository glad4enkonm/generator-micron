const Generator = require("yeoman-generator").default;


module.exports = class extends Generator {
    pkg;
    initializing() {
        this.composeWith(require.resolve('../migrations'), [], {calledFromApp: true})
        this.composeWith(require.resolve('../repository'), [], {calledFromApp: true})
        this.composeWith(require.resolve('../controller'), [], {calledFromApp: true})
        this.composeWith(require.resolve('../store'), [], {calledFromApp: true})

        const config = this.config.getAll()
        this.answers = {...config.promptValues, entity: config.entity}
    }

    async prompting() {

    }

    writing() {
    }

    install() {
    }
}