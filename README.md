# Instructions to run with podman and serve as https
**https is required for a pwa to run**
**Instructions for creating local certificates at this website.**
(https://github.com/FiloSottile/mkcert)
### I don't have a domain name so will have to manually trust the certificates I create
**for macos**
brew install mkcert
mkcert --install
*this installs the cert so browsers on this machine will trust.(firefox needs nss installed first)
For the certificates to be trusted on mobile devices, you will have to install the root CA. It's the rootCA.pem file in the folder printed by mkcert -CAROOT.*

### On iOS, you can either use AirDrop, email the CA to yourself, or serve it from an HTTP server. After opening it, you need to install the profile in Settings > Profile Downloaded and then enable full trust in it.
`mkcert --CAROOT` **this gives path to** *rootCA.pem*

### Development laptop current ip, changes so check first and use current
mkcert 192.168.1.7

### use the certs in the dockerfile

#Changed to host at github as you get https by default.

