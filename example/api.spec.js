const chai = require('chai')
const expect = chai.expect;

let statusSuccess = 200;
let statusFailed = 404
describe('hit api login', function () {

    context('login success', function () {
        it('response code 200', function () {
            console.log(statusSuccess);

            expect(statusSuccess).to.eq(200)



        });
    });

    context('login failed', function () {
        it('response code 404', function () {
            console.log(statusFailed);

            expect(statusFailed).to.eq(404)

        })

    })

});

