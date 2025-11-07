import React from 'react'
import Card from './Card'
const cardContent = [
    {
        title: "Card Title 1",
        description: "This is the description for Card 1.",
        imageUrl: "https://images.unsplash.com/photo-1761839262867-af53d08b0eb5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0Mnx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600",
        buttonText: "Learn More",
    },
    {
        title: "Card Title 2",
        description: "This is the description for Card 2.",
        imageUrl: "https://plus.unsplash.com/premium_photo-1664475945300-2a152f7f9e54?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
        buttonText: "Learn More",
    },
    {
        title: "Card Title 3",
        description: "This is the description for Card 3.",
        imageUrl: "https://plus.unsplash.com/premium_photo-1661962778501-71e563b72c60?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEyfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600",
        buttonText: "Learn More",
    },
    {
        title: "Card Title 4",
        description: "This is the description for Card 4.",
        imageUrl: "https://images.unsplash.com/photo-1762386084184-022a12e08b37?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600",
        buttonText: "Learn More",
    },
    {
        title: "Card Title 5",
        description: "This is the description for Card 5.",
        imageUrl: "https://images.unsplash.com/photo-1761959939997-bde7210e7b1f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyNXx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600",
        buttonText: "Learn More",
    },
    {
        title: "Card Title 6",
        description: "This is the description for Card 6.",
        imageUrl: "https://images.unsplash.com/photo-1762071406923-3f5c3f5e2e8b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600",
        buttonText: "Learn More",
    },
    {
        title: "Card Title 7", 
        description: "This is the description for Card 7.",
        imageUrl: "https://images.unsplash.com/photo-1762071406923-3f5c3f5e2e8b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600",
        buttonText: "Learn More",
    },
    {
        title: "Card Title 8",
        description: "This is the description for Card 8.",
        imageUrl: "https://images.unsplash.com/photo-1761839262867-af53d08b0eb5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0Mnx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600",
        buttonText: "Learn More",
    }
];


const CardData = () => {
    return (
        <div className='cardContainer'>
            {   
                cardContent.map((card, index) => {
                    return (
                        <Card
                            key={index}
                            title={card.title}
                            description={card.description}
                            imageUrl={card.imageUrl}
                            buttonText={card.buttonText}
                        />
                    )
                })}
        </div>
    )
}

export default CardData
