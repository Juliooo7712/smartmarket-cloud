const express = require("express");
const cors = require("cors");

const {
  PutCommand,
  ScanCommand
} = require("@aws-sdk/lib-dynamodb");

const { v4: uuidv4 } = require("uuid");

const dynamodb = require("./config/dynamodb");

const app = express();

app.use(cors());
app.use(express.json());

const TABLE_NAME = "SmartMarketLists";

app.get("/", (req, res) => {
  res.json({
    status: "OK",
    message: "SmartMarket API Running 🚀"
  });
});

app.get("/lists", async (req, res) => {

  try {

    const command = new ScanCommand({
      TableName: TABLE_NAME
    });

    const data = await dynamodb.send(command);

    res.json(data.Items || []);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Error obteniendo listas"
    });

  }

});

app.post("/lists", async (req, res) => {

  try {

    const { name, items } = req.body;

    const newList = {
      id: uuidv4(),
      name,
      items,
      completed: 0,
      createdAt: new Date().toISOString()
    };

    const command = new PutCommand({
      TableName: TABLE_NAME,
      Item: newList
    });

    await dynamodb.send(command);

    res.json({
      success: true,
      data: newList
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Error creando lista"
    });

  }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
