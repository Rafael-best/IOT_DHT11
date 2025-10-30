const { SerialPort } = require("serialport");
const { ReadlineParser } = require("@serialport/parser-readline");
const mqtt = require("mqtt");

<<<<<<< HEAD
const port = new SerialPort({ path: "COM6", baudRate: 9600 });
=======
const port = new SerialPort({ path: "COM5", baudRate: 9600});
>>>>>>> 3dd5fb9549f3298d4159558a87a324b0360a2aaa
const parser = port.pipe(new ReadlineParser({ delimiter: "\n" }));

const client = mqtt.connect("mqtt://broker.hivemq.com:1883");
const topic = "senai/iot/dht11";

client.on("connect", () => {
    console.log("Conectado ao broker MQTT!");
<<<<<<< HEAD
  });

  parser.on("data", (line) => {
  try {
    const data = JSON.parse(line.trim());
    console.log("Recebido:", data);

    client.publish(topic, JSON.stringify(data));
    console.log("Publicado no MQTT:", data);
  } catch (err) {
    console.error("Erro ao parsear:", line);
  }
});

  // Modo de teste: se iniciar o script com --test, publica payloads de exemplo a cada 5s
  if (process.argv.includes('--test')) {
    console.log('Modo de teste ativado: publicando dados exemplo a cada 5s');
    setInterval(() => {
      const payload = {
        temperatura: Number((20 + Math.random() * 10).toFixed(1)),
        umidade: Number((40 + Math.random() * 20).toFixed(1))
      };
      client.publish(topic, JSON.stringify(payload), (err) => {
        if (err) console.error('Erro ao publicar teste:', err);
        else console.log('Publicado (teste):', payload);
      });
    }, 5000);
  }
=======
});

parser.on("data", (line) => {
    try {
        const data = JSON.parse(line.trim());
        console.log("Recebido: ", data);

        client.publish(topic, JSON.stringify(data));
        console.log("Publicado no MQTT", data);
    } catch (error) {
        console.log("Erro ao parsear: ", line);
    }
});
>>>>>>> 3dd5fb9549f3298d4159558a87a324b0360a2aaa
