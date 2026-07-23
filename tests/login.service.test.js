const loginService = require('../src/modules/login/login.service');

describe('login.service', () => {
  test('autentica credenciales válidas', () => {
    const result = loginService.authenticate('demo', 'demo123');

    expect(result.success).toBe(true);
    expect(result.user.username).toBe('demo');
    expect(result.user).not.toHaveProperty('password');
  });

  test('rechaza credenciales inválidas', () => {
    const result = loginService.authenticate('demo', 'wrong');

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/inválidas/i);
  });

  test('requiere usuario y contraseña', () => {
    const result = loginService.authenticate('', '');

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/obligatorios/i);
  });

  test('logout limpia la sesión', () => {
    const session = { user: { id: 1, username: 'demo' } };
    const result = loginService.logout(session);

    expect(result.success).toBe(true);
    expect(session.user).toBeNull();
  });
});
