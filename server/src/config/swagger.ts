import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'SwipeCircle API Documentation',
      version: '1.0.0',
      description: 'A comprehensive collectibles exchange platform API that enables users to trade rare and valuable items including books, video games, retro games, vinyl records, and more.',
      contact: {
        name: 'SwipeCircle Team',
        email: 'admin@swipecircle.com',
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
        description: 'Development server',
      },
      {
        url: 'https://api.swipecircle.com/api',
        description: 'Production server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'User ID',
            },
            name: {
              type: 'string',
              description: 'User full name',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email address',
            },
            role: {
              type: 'string',
              enum: ['user', 'admin'],
              description: 'User role',
            },
            bio: {
              type: 'string',
              description: 'User biography',
            },
            avatar: {
              type: 'string',
              description: 'User avatar URL',
            },
            products: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Array of product IDs owned by user',
            },
            wishlist: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Array of product IDs in wishlist',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        Product: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'Product ID',
            },
            title: {
              type: 'string',
              description: 'Product title',
            },
            description: {
              type: 'string',
              description: 'Product description',
            },
            images: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Array of image URLs',
            },
            category: {
              type: 'string',
              description: 'Product category',
            },
            contentType: {
              type: 'string',
              enum: ['BOOK', 'VIDEO_GAME', 'RETRO_GAME', 'RARE_MEDIA', 'COLLECTIBLE', 'LIMITED_EDITION', 'SPECIAL_EDITION'],
              description: 'Type of content',
            },
            rarity: {
              type: 'string',
              enum: ['COMMON', 'UNCOMMON', 'RARE', 'VERY_RARE', 'ULTRA_RARE', 'ONE_OF_A_KIND'],
              description: 'Rarity level',
            },
            condition: {
              type: 'string',
              enum: ['MINT', 'NEAR_MINT', 'EXCELLENT', 'GOOD', 'FAIR', 'POOR'],
              description: 'Item condition',
            },
            availableForExchange: {
              type: 'boolean',
              description: 'Whether item is available for exchange',
            },
            metadata: {
              type: 'object',
              description: 'Dynamic metadata based on content type',
            },
            owner: {
              type: 'string',
              description: 'Owner user ID',
            },
            status: {
              type: 'string',
              enum: ['AVAILABLE', 'PENDING', 'EXCHANGED'],
              description: 'Product status',
            },
            views: {
              type: 'number',
              description: 'Number of views',
            },
            likes: {
              type: 'number',
              description: 'Number of likes',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        ExchangeRequest: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'Exchange request ID',
            },
            requester: {
              type: 'string',
              description: 'Requester user ID',
            },
            owner: {
              type: 'string',
              description: 'Owner user ID',
            },
            requestedProduct: {
              type: 'string',
              description: 'Requested product ID',
            },
            offeredProduct: {
              type: 'string',
              description: 'Offered product ID',
            },
            status: {
              type: 'string',
              enum: ['PENDING', 'ACCEPTED', 'REJECTED', 'COMPLETED', 'CANCELLED'],
              description: 'Exchange status',
            },
            message: {
              type: 'string',
              description: 'Optional message from requester',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              description: 'Error message',
            },
            error: {
              type: 'string',
              description: 'Error details',
            },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
    tags: [
      {
        name: 'Authentication',
        description: 'User authentication endpoints',
      },
      {
        name: 'Users',
        description: 'User management endpoints',
      },
      {
        name: 'Products',
        description: 'Product management endpoints',
      },
      {
        name: 'Exchange Requests',
        description: 'Exchange request endpoints',
      },
      {
        name: 'Admin',
        description: 'Admin-only endpoints for platform management',
      },
      {
        name: 'Authenticity',
        description: 'Product authenticity verification endpoints',
      },
      {
        name: 'Provenance',
        description: 'Product ownership history endpoints',
      },
      {
        name: 'Content Types',
        description: 'Content type information endpoints',
      },
    ],
  },
  apis: ['./src/routes/*.ts', './src/controllers/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
