import json
import os
import discord
from discord.ext import tasks, commands
import asyncio
from dotenv import load_dotenv

load_dotenv()
HOST = "127.0.0.1"  # Standard loopback interface address (localhost)
PORT = 65432  # Port to listen on (non-privileged ports are > 1023)
# print(__file__)

token=os.getenv("token")
# clientID=d["clientId"]
# guildID=d["guildId"]

class MyClient(discord.Client):
    async def setup_hook(self):
        # Start the TCP server in the background
        self.server_task = asyncio.create_task(main())
    
    async def on_ready(self):
        print(f'Logged on as {self.user}!')


    async def on_message(self, message):
        print(f'Message from {message.author} in channel #{message.channel} in server {message.guild}: {message.content}')


async def handle_client(reader: asyncio.StreamReader, writer: asyncio.StreamWriter):
    addr = writer.get_extra_info("peername")
    print(f"Connected by {addr}")

    data_buffer = b""

    while True:
        data = await reader.read(1024)
        if not data:
            break
        data_buffer += data
        writer.write(data)
        await writer.drain()

    text = data_buffer.decode()
    print(text)

    try:
        payload = json.loads(text)
    except Exception as e:
        print("JSON error:", e)
    # TODO: here we could have a specific type key that specifies what to do with the info, eg send a broadcast, dm, server message, etc

    await sendMessage(payload)
    
    writer.close()
    await writer.wait_closed()

async def sendMessage(payload):
    if(client.is_ready):
        user = await client.fetch_user(payload["user"])
        await user.send(payload["message"])


async def main():
    server = await asyncio.start_server(handle_client, HOST, PORT)
    print(f"Server running on {HOST}:{PORT}")

    async with server:
        await server.serve_forever()


intents = discord.Intents.default()
intents.message_content = True

client = MyClient(intents=intents)
client.run(token)
