import { ImageSource, ImageSourcePropType } from "react-native"

export interface Product {
    name: string,
    drink: string,
    price: string,
    path: ImageSourcePropType,
    explanation: string
}
export const products : Product[] = [
    {
        name :'The Hypothesis',
        drink: 'Espresso',
        price: '₹215',
        path: require('../../../assets/images/the-hypothesis.png'), 
        explanation: 'A concentrated shot of pure,\nunadulterated coffee goodness.\nThe starting point for many great\nexperiments.'
    },   
    {
        name: 'The Dilution',
        drink: 'Americano',
        price: '₹235',
        path: require('../../../assets/images/the-dilution.png'), 
        explanation: 'Carefully diluted with hot water to\ncreate a longer, smoother\nexperience. Perfect for those\n all-night study sessions.'
    },
    {
        name: 'The Milky Way',
        drink: 'Latte',
        price: '₹265',
        path: require('../../../assets/images/the-milky-way.png'), 
        explanation: 'Our smooth espresso swirled with\nsteamed milk, topped with a\ndelicate layer of foam. A creamy\n galaxy in a cup.'
    },
    {
        name: 'The Stratosphere',
        drink: 'Cappucino',
        price: '₹260',
        path: require('../../../assets/images/the-stratosphere.png'), 
        explanation: 'Equal parts espresso, steamed\nmilk, and frothy foam. A perfectly\nbalanced blend, reaching new\nheights of flavor.'
    },
    {
        name: 'The Dark Matter\nFusion',
        drink: 'Mocha',
        price: '₹315',
        path: require('../../../assets/images/the-dark-matter-fusion.png'), 
        explanation: 'A rich fusion of espresso,\ndecadent chocolate, and steamed\nmilk. A mysterious and irresistible\nforce.'
    },
    {
        name: 'The Slow\nReaction',
        drink: 'Cold Brew',
        price: '₹285',
        path: require('../../../assets/images/the-slow-reaction.png'), 
        explanation: 'Coffee steeped for hours in cold\nwater, resulting in a super\nsmooth, low-acid concentrate. A\npatiently crafted masterpiece.'
    }
]