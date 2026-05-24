const verificarStatus = require('./app');

test('O sistema deve retornar status online', () => {
    expect(verificarStatus()).toEqual({ status: "online" });
});
