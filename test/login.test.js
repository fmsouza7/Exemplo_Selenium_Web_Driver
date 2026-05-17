import assert from 'node:assert';
import { Builder, Browser, By, Key, until } from 'selenium-webdriver';

describe ('Testes do Modulo Login', () => {
    it('Deve permitir o login quando usar credenciai válidas', async () => {
        //Pré-condições
        const driver = await new Builder().forBrowser('chrome').build();
        await driver.get('https://quick-notes.club/');
        
        //Ações
        await driver.findElement(By.id('login-email')).sendKeys('test@dor.com');
        await driver.findElement(By.id('login-password')).sendKeys('12345678', Key.RETURN);

        //Pós-condições
        await driver.wait(until.elementIsVisible(driver.findElement(By.id('user-name'))), 5000)
        const saudacao = await driver.findElement(By.id('user-name')).getText();
        assert.equal(saudacao, 'Hi, Testador');
        
    });
});