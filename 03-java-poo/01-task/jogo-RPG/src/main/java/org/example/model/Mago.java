package org.example.model;

import java.util.Random;

public class Mago extends Personagem{

    private int mana;

    public Mago(int nivel, String nome) {
        super(nivel, nome);
        this.mana = 100;
    }

    @Override
    public double atacar() {
        this.setMana(this.getMana() - 50);
        return this.getNivel() * 2;
    }

    public void recarregarMana(){
        this.setMana(this.getMana() + 100);
    }

    @Override
    public int receberDano(int dano){
        Random random = new Random();
        int danoAnulado = random.nextInt((3 - 1) + 1) + 1;
        return super.receberDano(dano * (1 -(danoAnulado /10)));
    }

    public int getMana() {
        return mana;
    }

    public void setMana(int mana) {
        this.mana = mana;
    }


}
