package org.example;

import org.example.model.Arqueiro;
import org.example.model.Guerreiro;
import org.example.model.Mago;
import org.example.model.Personagem;

import java.util.Scanner;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    static void main() {
        Scanner entrada = new Scanner(System.in);
        Personagem[] jogadores = new Personagem[2];

        System.out.println("Escola a classe do play 1: ");

        for (int i = 0; i < 2; i++){
            System.out.println("Escola a classe do play " + (i+1) + ": 1 - Guerreiro | 2 - Mago | 3 - Arqueiro ");
            int classe = Integer.parseInt(entrada.nextLine());

            System.out.println("Digite o nome do personagem: ");
            String nome = entrada.nextLine();

            System.out.println("Digite o nivel do personagem: ");
            int nivel = Integer.parseInt(entrada.nextLine());

            Personagem personagem = switch (classe){
                case 1 -> {
                    System.out.println("Digite a vida da armadura do personagem: ");
                    int armadura = Integer.parseInt(entrada.nextLine());
                    yield personagem = new Guerreiro(nivel, nome, armadura);
                }
                case 2 -> {
                    yield personagem = new Mago(nivel, nome);
                }
                case 3 -> personagem = new Arqueiro(nivel, nome);

                default -> {
                        System.out.println("Entrada invalida!");
                        i--;
                        yield null;
                }
            };
            jogadores[i] = personagem;
        }

        System.out.println("Batalha:");
        int play1;
        int play2;
        int turno = 1;
        String pauseTurno;

        System.out.println("Jogador 1 - Vida: " + jogadores[0].getVida());
        System.out.println("Jogador 2 - Vida: " + jogadores[1].getVida());

        while (jogadores[0].getVida() >  0 &&  jogadores[1].getVida() >  0){
            System.out.println("Turno: " + turno);
            System.out.println("Jogador 1: ");
            System.out.println("Ataca!");
            if (jogadores[0].getClass() == Mago.class){
                System.out.println("Mago escolha o tipo do ataque: 1 - Ataque comum | 2 - Recarregar Mana");
                play1 = Integer.parseInt(entrada.nextLine());

                switch (play1) {
                    case 1 -> {
                        if(((Mago) jogadores[0]).getMana() <= 0){
                            System.out.println("Ataque falhou - Recarregue a Mana para atacar!");
                        }else {
                            System.out.println("Ataque comum");
                            jogadores[1].receberDano((int)jogadores[0].atacar());
                            System.out.println("Mana: " + ((Mago) jogadores[0]).getMana());
                        }

                    }
                    case 2 -> {
                        System.out.println("Recarregando Mana!");
                        ((Mago) jogadores[0]).recarregarMana();
                    }
                }
            }else {
                System.out.println("Ataque comum");
                jogadores[1].receberDano((int)jogadores[0].atacar());
            }
            if(jogadores[1].getVida() <= 0){
                break;
            }
            System.out.println("==============================================================================");
            System.out.println("Jogador 2: ");
            System.out.println("Ataca!");
            if (jogadores[1].getClass() == Mago.class){
                System.out.println("Mago escolha o tipo do ataque: 1 - Ataque comum | 2 - Recarregar Mana");
                play2 = Integer.parseInt(entrada.nextLine());

                switch (play2) {
                    case 1 -> {
                        if(((Mago) jogadores[1]).getMana() <= 0){
                            System.out.println("Ataque falhou - Recarregue a Mana para atacar!");
                        }else {
                            System.out.println("Ataque comum");
                            jogadores[0].receberDano((int)jogadores[1].atacar());
                            System.out.println("Mana: " + ((Mago) jogadores[1]).getMana());
                        }
                    }
                    case 2 -> {
                        System.out.println("Recarregando Mana!");
                        ((Mago) jogadores[1]).recarregarMana();
                    }
                }
            }else {
                System.out.println("Ataque comum");
                jogadores[0].receberDano((int)jogadores[1].atacar());
            }
            System.out.println("Jogador 1 - Vida: " + jogadores[0].getVida());
            System.out.println("Jogador 2 - Vida: " + jogadores[1].getVida());
            System.out.println("Precione enter para continuar: ");
            pauseTurno = entrada.nextLine();

        }

        System.out.println("==============================================================================");
        System.out.println("Jogador 1 - Vida: " + jogadores[0].getVida());
        System.out.println("Jogador 2 - Vida: " + jogadores[1].getVida());
        System.out.println("Fim de Jogo!");
        System.out.println("==============================================================================");
    }
}
