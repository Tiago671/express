import { prisma } from '../../lib/prisma.ts'
import { z } from "zod";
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
        if(!customer) {
            return res.status(404).json({ message: "Customer not found" })
        }

        return res.status(200).json(customer)
    }
    async showUnique(req, res){
        const customerId = parseInt(req.params.id)

        const customer = await prisma.customer.findUnique({
            where: {
                id: customerId
            }
        })
        if(!customer) {
            return res.status(404).json({ message: "Customer not found" })
        }
        return res.status(200).json(customer)
    }

    async create(req, res){
        const { name, email } = req.body

        const schema = z.object({
            name: z.string(),
            email: z.string().email()
        })

        if(!(await schema.safeParse({ name, email }).success)) {
            return res.status(400).json({ message: "Invalid data" })
        }
        const customer = await prisma.customer.create({
            data: req.body
        })
        if(!customer) {
            return res.status(400).json({ message: "Failed to create customer" })
        }
        return res.status(201).json(customer)
    }

    async update(req, res){
        const customerId = parseInt(req.params.id)


        const schema = z.object({
            name: z.string(),
            email: z.string().email()
        })

        if(!(await schema.safeParse(req.body).success)) {
            return res.status(400).json({ message: "Invalid data" })
        }
        const customer = await prisma.customer.update({
            where: {
                id: customerId
            },
            data: req.body
            
        }) 

        if(!customer) {
            return res.status(404).json({ message: "Customer not found" })
        }
        return res.status(200).json(customer)
    }

    async destroy(req, res){
        const customerId = parseInt(req.params.id)
        const customer = await prisma.customer.delete({
            where: {
                id: customerId,
            },
            

        })
        if(!customer) {
            return res.status(404).json({ message: "Customer not found" })
        }
        return res.status(200).json(customer)
    }
}


export const customersController = new CustomersController()