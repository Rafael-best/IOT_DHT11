#include <DHT.h>
#define DHTPIN 2
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  float h = dht.readHumidity();
  float t = dht.readTemperature();

  if (!isnan(h) && !isnan(t)) {
    Serial.print("{\"temperatura\":");
    Serial.print(t);
    Serial.print(",\"umidade\":");
    Serial.print(h);
    Serial.println("}");
  } else {
<<<<<<< HEAD
    Serial.println("{\"erro\":true}");
=======
    Serial.print("{\"erro\":true}");
>>>>>>> 3dd5fb9549f3298d4159558a87a324b0360a2aaa
  }
  delay(2000);
}