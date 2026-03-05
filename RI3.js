class Telefone{
    constructor(ddd, numero){
        this.ddd=ddd
        this.numero=numero
    }
}

class Endereco{
    constructor(estado, cidade, rua, numero){
        this.estado=estado
        this.cidade=cidade
        this.rua=rua
        this.numero=numero
    }

    get estadoUpper(){
        return this.estado.toUpperCase()
    }
    get estadoLower(){
        return this.estado.toLowerCase()
    }

    get cidadeUpper(){
        return this.cidade.toUpperCase()
    }
    get cidadeLower(){
        return this.cidade.toLowerCase()
    }

    get ruaUpper(){
        return this.rua.toUpperCase()
    }
    get ruaLower(){
        return this.rua.toLowerCase()
    }

    detalhar(){
       return `Estado: ${this.estado} cidade: ${this.cidade} rua: ${this.rua} número: ${this.numero}`
    }
}



class Cliente{
    #cpf
    constructor(nome, cpf, endereco){
        this.nome=nome
        this.#cpf=cpf
        this.endereco=endereco
        this.telefones = new Set()
    }

    get nomeUpper(){
        return this.nome.toUpperCase()
    }
    get nomeLower(){
        return this.nome.toLowerCase()
    }

    get cpf(){
        return this.#cpf
    }

    get enderecoUpper(){
        return this.endereco.toUpperCase()
    }
    get enderecoLower(){
        return this.endereco.toLowerCase()
    }

    listarTelefones(){
        let lista = ''
        for(let telefone of this.telefones){
            lista += `ddd: ${telefone.ddd} numero: ${telefone.numero} \n`
        }
        return lista
    }

    detalhar(){
        return `Nome: ${this.nome}
Endereço: ${this.endereco.detalhar()}
${this.listarTelefones()}`
    }
}

class Empresa{
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco){
        this.razaoSocial=razaoSocial
        this.nomeFantasia=nomeFantasia
        this.#cnpj = cnpj
        this.endereco = endereco
        this.clientes = new Set()
        this.telefones = new Set()
    }

    get razaoUpper(){
        return this.razaoSocial.toUpperCase()
    }
    get razaoLower(){
        return this.razaoSocial.toLowerCase()
    }

    get nomeFanUpper(){
        return this.nomeFantasia.toUpperCase()
    }
    get nomeFanLower(){
        return this.nomeFantasia.toLowerCase()
    }

    get cnpj(){
        return this.#cnpj
    }

    listarTelefones(){
        let lista = ''
        for(let telefone of this.telefones){
            lista += `ddd: ${telefone.ddd} numero: ${telefone.numero}\n`
        }
        return lista
    }

    listarClientes(){
        let lista = ''
        for(let cliente of this.clientes){
            lista += cliente.detalhar() + '\n'
        }
        return lista
    }

    detalhar(){
        return `Razão Social: ${this.razaoSocial}
Nome Fantasia: ${this.nomeFantasia}
--------------------------------
${this.listarClientes()} `
    }
}

let tel1 = new Telefone('12', '981435323')
let tel2 = new Telefone('12', '982570045')
let tel3 = new Telefone('12', '981325242')
let tel4 = new Telefone('12', '981192235')
let tel5 = new Telefone('12', '997544578')
let tel6 = new Telefone('12', '997043446')
let tel7 = new Telefone('12', '39175460')
let tel8 = new Telefone('11', '39658745')
let tel9 = new Telefone('15', '954678965')
let tel10 = new Telefone('12', '997856423')
let tel11 = new Telefone('23', '30968547')
let tel12 = new Telefone('12', '985647623')

let endereco1 = new Endereco('Av. Andromeda', '550', 'São Jose dos Campos', 'SP')
let endereco2 = new Endereco('Av. Andromeda', '930', 'São Jose dos Campos', 'SP')
let endereco3 = new Endereco('Av. Andromeda', '1084', 'São Jose dos Campos', 'SP')
let endereco4 = new Endereco('Av. Cidade Jardim', '75', 'São Jose dos Campos', 'SP')
let endereco5 = new Endereco('Av. Cidade Jardim', '115', 'São Jose dos Campos', 'SP')
let endereco6 = new Endereco('Av. Cidade Jardim', '86', 'São Jose dos Campos', 'SP')

let cliente1 = new Cliente('João', '123456789', endereco5)
cliente1.telefones.add(tel1)
cliente1.telefones.add(tel2)

let cliente2 = new Cliente('Fernanda', '124578963', endereco3)
cliente2.telefones.add(tel3)
cliente2.telefones.add(tel4)

let cliente3 = new Cliente('Marcos', '369258147', endereco4)
cliente3.telefones.add(tel5)
cliente3.telefones.add(tel6)

let cliente4 = new Cliente('Jordana', '852741963', endereco6)
cliente4.telefones.add(tel7)
cliente4.telefones.add(tel8)

let cliente5 = new Cliente('Gabriel', '654983217', endereco2)
cliente5.telefones.add(tel9)
cliente5.telefones.add(tel10)

let emp1 = new Empresa('ABC Ltda', 'Ilumina', '4228265984', endereco1)
emp1.telefones.add(tel11)
emp1.telefones.add(tel12)

emp1.clientes.add(cliente1)
emp1.clientes.add(cliente2)
emp1.clientes.add(cliente3)
emp1.clientes.add(cliente4)
emp1.clientes.add(cliente5)

console.log(emp1.detalhar())