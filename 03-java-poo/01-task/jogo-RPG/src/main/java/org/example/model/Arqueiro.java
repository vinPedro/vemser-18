package org.example.model;

import java.util.Random;

public class Arqueiro extends Personagem{

    public Arqueiro(int nivel, String nome) {
        super(nivel, nome);
    }

    @Override
    public double atacar() {
        Random random = new Random();
        int multiplicadorDano = random.nextInt((4 - 1) + 1) + 1;
        return this.getNivel() * multiplicadorDano;
    }

    @Override
    public int receberDano(int dano){
        Random random = new Random();
        int danoAnulado = random.nextInt((4 - 1) + 1) + 1;
        return super.receberDano(dano * (1 -(danoAnulado /10)));
    }
}
