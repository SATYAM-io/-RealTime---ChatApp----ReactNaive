import prisma from "../../lib/db"

export const sendFriendRequest = async(senderId, receiverId) => {
    if(senderId === receiverId) throw new Error('Sender and receiver cannot be the same')

    


}

export const getFriendsDetailed = async(userId) => {
    
}


export const discoverUsers = async(userId, search = "") => {
    const q = search.trim();
    const users = await prisma.user.findMany({
        where:{
            id:{not:userId},
            ...(
                q ? {
                    OR:[
                        {name: {contains: q, mode:'insensitive'}},
                        {email: {contains: q, mode:'insensitive'}}
                    ]
                } : {}
            )
        },
        select:{
            id:true,
            name:true,
            image:true,
            email:true,
            
        },
        orderBy:{
            createdAt: "desc"
        },
        take: 50
    })
    if(users.length === 0 ) return []

}