import { prisma } from '../../lib/prisma.ts'
class CustomersController {

    async showAll(req, res){
        const { name} = req.query
        const customer = await prisma.customer.findMany({
            where :{
                name: {
                    contains: name
                }                
            }
        })
        let status = customers ? 200 : 400

        return res.json(customers).status(status)
    }
    async showUnique(req, res){
        const customerId = parseInt(req.params.id)

        const customer = await prisma.customer.findUnique({
            where: {
                id: customerId
            }
        })
        let status = customer ? 200 : 400
        return res.json(customer).status(status)
        
    }

    async create(req, res){
        const { name, email } = req.body
        const customer = await prisma.customer.create({
            data: {
                name,
                email,
            }
        })
        let status = customers ? 201 : 400
        return res.json(customer).status(status)
    }

    async update(req, res){
        const customerId = parseInt(req.params.id)
        const { ...customerContent } = req.body
        const customer = await prisma.customer.update({
            where: {
                id: customerId
            },
            data: {
                ...customerContent
            }
        }) 

        let status = customers ? 200 : 400
        res.json(customer).status(status)
    }

    async destroy(req, res){
        const customerId = parseInt(req.params.id)
        const customer = await prisma.customer.delete({
            where: {
                id: customerId,
            },
            

        })

        let status = customers ? 200 : 400
        res.json(customer).status(status)
    }
}


export const customersController = new CustomersController()