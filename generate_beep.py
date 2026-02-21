import wave, math, struct

# Configurações do áudio
# 0.2 segundos de duração, 1000Hz (tom agudo de buzzer)
duration = 0.2
frequency = 1000.0
sample_rate = 44100.0
num_samples = int(duration * sample_rate)

# Nome do arquivo de saída
file_path = 'assets/beep.wav'

# Criação do arquivo WAV
obj = wave.open(file_path, 'w')
obj.setnchannels(1)  # Mono
obj.setsampwidth(2)  # 2 bytes por sample (16-bit)
obj.setframerate(sample_rate)

for i in range(num_samples):
    # Senóide
    value = int(32767.0 * math.sin(2.0 * math.pi * frequency * i / sample_rate))
    # Packing em short (16-bit)
    data = struct.pack('<h', value)
    obj.writeframesraw(data)

obj.close()
print(f"Arquivo gerado: {file_path}")
