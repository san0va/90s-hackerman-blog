#!/usr/bin/env python3
"""
90's Hackerman Blog Server
A simple HTTP server with that authentic underground feel
"""

import http.server
import socketserver
import os
import sys
from datetime import datetime

class HackermanHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        """Override to add some 90's hacker flair to logs"""
        timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        client_ip = self.client_address[0]
        
        # Add some color to the logs
        print(f"\033[92m[{timestamp}]\033[0m \033[94m{client_ip}\033[0m - {format % args}")
    
    def end_headers(self):
        """Add some custom headers for that authentic feel"""
        self.send_header('X-Powered-By', 'Underground Linux Chronicles')
        self.send_header('X-Hackerman', 'Elite')
        self.send_header('X-Frame-Options', 'ALLOWALL')  # Allow iframes
        self.send_header('Access-Control-Allow-Origin', '*')  # Allow CORS
        super().end_headers()

def print_banner():
    """Print the server startup banner"""
    banner = """
    ██╗  ██╗ █████╗  ██████╗██╗  ██╗███████╗██████╗ ███╗   ███╗ █████╗ ███╗   ██╗
    ██║  ██║██╔══██╗██╔════╝██║ ██╔╝██╔════╝██╔══██╗████╗ ████║██╔══██╗████╗  ██║
    ███████║███████║██║     █████╔╝ █████╗  ██████╔╝██╔████╔██║███████║██╔██╗ ██║
    ██╔══██║██╔══██║██║     ██╔═██╗ ██╔══╝  ██╔══██╗██║╚██╔╝██║██╔══██║██║╚██╗██║
    ██║  ██║██║  ██║╚██████╗██║  ██╗███████╗██║  ██║██║ ╚═╝ ██║██║  ██║██║ ╚████║
    ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝
    
    \033[92m                    UNDERGROUND LINUX CHRONICLES SERVER\033[0m
    \033[93m                        "In root we trust, in code we hack"\033[0m
    """
    print(banner)

def main():
    # Change to the directory containing our blog files
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    # Print the banner
    print_banner()
    
    # Server configuration
    PORT = 12000  # Using the specified port
    HOST = "0.0.0.0"  # Allow access from any host
    
    # Create the server
    with socketserver.TCPServer((HOST, PORT), HackermanHTTPRequestHandler) as httpd:
        print(f"\033[92m[SYSTEM]\033[0m Server starting on {HOST}:{PORT}")
        print(f"\033[94m[INFO]\033[0m Access the blog at: http://localhost:{PORT}")
        print(f"\033[94m[INFO]\033[0m External access: https://work-1-gqpdbdqmohtyituz.prod-runtime.all-hands.dev")
        print(f"\033[93m[WARN]\033[0m Press Ctrl+C to shutdown the server")
        print(f"\033[91m[DEBUG]\033[0m Serving files from: {os.getcwd()}")
        print()
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print(f"\n\033[91m[SHUTDOWN]\033[0m Server shutting down...")
            print(f"\033[92m[SYSTEM]\033[0m Goodbye, hackerman. Stay curious, stay ethical.")

if __name__ == "__main__":
    main()