import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'chai';
import { CharacterManager } from '../../src/CharacterManager.js';

let characterManager;
let currentModifier;

Given('сьогодні значення характеристики дорівнює {string}', function (valueStr) {
    characterManager = new CharacterManager();
    this.value = parseInt(valueStr, 10);
});

When('я запитую який буде модифікатор', function () {
    currentModifier = characterManager.getModifier(this.value);
});

Then('я маю отримати відповідь {string}', function (expectedModifierStr) {
    const expectedModifier = parseInt(expectedModifierStr, 10);
    expect(currentModifier).to.equal(expectedModifier);
});
