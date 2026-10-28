package org.example;

import org.example.model.Produto;
import org.example.model.ProdutoDigital;
import org.example.model.ProdutoFisico;
import org.example.model.ProdutoPromocional;

import java.util.ArrayList;
import java.util.Scanner;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {

    static void main() {
        Scanner entrada = new Scanner(System.in);
        ArrayList<Produto> carrinho = new ArrayList<>();

        System.out.println("Nome do Vendedor: ");
        String nomeVendedor = entrada.nextLine();

        //Produto produto;
        System.out.println("Digite o tipo do produto: 1 - Produto Fisico | 2 - Produto Digital | 3 - Produto Promocional | 0 - Sair do Sistema");
        int tipoProduto = tipoProduto = Integer.parseInt(entrada.nextLine());;

        do {

            System.out.println("Digite o nome do Produto: ");
            String nomeProduto = entrada.nextLine();

            System.out.println("Digite o Preço Base do Produto: ");
            double precoBase = Double.parseDouble(entrada.nextLine());

            Produto produto = switch (tipoProduto){
                case 1 -> {
                    System.out.println("Digite o Peso do Produto: ");
                    float peso = Float.parseFloat(entrada.nextLine());
                    yield produto = new ProdutoFisico(nomeProduto, precoBase, peso);
                }
                case 2 -> {
                    System.out.println("Digite o tamanho do Arquivo: ");
                    float tamanho = Float.parseFloat(entrada.nextLine());
                    yield produto = new ProdutoDigital(nomeProduto, precoBase, tamanho);
                }
                case 3 -> {
                    System.out.println("Digite o desconto do produto: ");
                    float desconto = Float.parseFloat(entrada.nextLine());
                    yield produto = new ProdutoPromocional(nomeProduto, precoBase, desconto);
                }
                default -> produto = null;
            };
            carrinho.add(produto);

            System.out.println("Digite o tipo do produto: 1 - Produto Fisico | 2 - Produto Digital | 3 - Produto Promocional | 0 - Sair do Sistema");
            tipoProduto = Integer.parseInt(entrada.nextLine());

        }while (tipoProduto != 0);

        System.out.println("Vendedor: " + nomeVendedor);
        for(Produto produto: carrinho){
            System.out.println(produto.detalhesProduto());
        }

//        Produto produtoFisico = new ProdutoFisico("Celular", 1500.00, 1);
//        Produto produtoDigital = new ProdutoDigital("Docs", 100.00, 1000);
//        Produto produtoPromocional = new ProdutoPromocional("Cadeira", 500.00, 75);
//
//        System.out.println("Produto Fisico - nome: " + produtoFisico.getNome() + " | Preço: " + produtoFisico.calcularPrecoFinal());
//        System.out.println("Produto Digital - nome: " + produtoDigital.getNome() + " | Preço: " + produtoDigital.calcularPrecoFinal());
//        System.out.println("Produto Promocional - nome: " + produtoPromocional.getNome() + " | Preço: " + produtoPromocional.calcularPrecoFinal());
    }

}
