export class CharacterManager {
    getModifier(value) {
        if (value < 10) return -5;
        if (value < 50) return 0;
        if (value < 90) return 10;
        return 25;
    }
}
