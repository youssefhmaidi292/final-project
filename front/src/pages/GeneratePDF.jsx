import { Page, Text, View, Document, StyleSheet, PDFViewer, Image } from '@react-pdf/renderer';
import logo from '../assets/logo.png'; 

const styles = StyleSheet.create({
  page: { flexDirection: 'column', backgroundColor: '#fff', padding: 20 },
  section: { marginBottom: 20 },
  logo: { width: 100, height: 100, marginBottom: 10 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
   headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center", 
    marginBottom: 20,
  },
   paragraph: { fontSize: 10},

  table: { 
    display: "table", 
    width: "auto", 
    borderStyle: "solid", 
    borderWidth: 1, 
    borderRightWidth: 0, 
    borderBottomWidth: 0 
  },
  tableRow: { flexDirection: "row" },
  tableCol: { 
    width: "25%", 
    borderStyle: "solid", 
    borderWidth: 1, 
    borderLeftWidth: 0, 
    borderTopWidth: 0 
  },
  tableCell: { 
    margin: 5, 
    fontSize: 12, 
    textAlign: "center" 
  },
  infoText: { fontSize: 12, marginBottom: 4 }
});



function GeneratePDF() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const deliveryDetails = JSON.parse(localStorage.getItem("deliveryDetails")) || {};
setTimeout(() => {
  localStorage.removeItem("cart");
  localStorage.setItem("orderSubmitted", "false");
}, 5000);


  return (
    <div style={{ width: '100%', height: '750px' }}>
      <PDFViewer width="100%" height="600">
        <Document>
          <Page size="A4" style={styles.page}>
            <View style={styles.headerRow}>
              <Image src={logo} style={styles.logo} />
              <Text style={styles.title}>Invoice</Text>
              <View style={styles.section}>
                <Text style={styles.paragraph}>Greenmode</Text>
                <Text style={styles.paragraph}>The company adress</Text>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.infoText}>Delivered To:</Text>
              <Text style={styles.infoText}>Name: {deliveryDetails.name || "-"}</Text>
              <Text style={styles.infoText}>Address: {deliveryDetails.address || "-"}</Text>
              <Text style={styles.infoText}>Phone: {deliveryDetails.phone || "-"}</Text>
            </View>


            <View style={styles.section}>
              <View style={styles.table}>
                <View style={styles.tableRow}>
                  <View style={styles.tableCol}><Text style={styles.tableCell}>Product</Text></View>
                  <View style={styles.tableCol}><Text style={styles.tableCell}>Quantity</Text></View>
                  <View style={styles.tableCol}><Text style={styles.tableCell}>Unit Price</Text></View>
                  <View style={styles.tableCol}><Text style={styles.tableCell}>Total</Text></View>
                </View>

               {cart.map((item, index) => (
  <View style={styles.tableRow} key={index}>
    <View style={styles.tableCol}>
      <Text style={styles.tableCell}>{item.product.title}</Text>
    </View>
    <View style={styles.tableCol}>
      <Text style={styles.tableCell}>{item.qty}</Text>
    </View>
    <View style={styles.tableCol}>
      <Text style={styles.tableCell}>
        ${Number(item.product.price).toFixed(2)}
      </Text>
    </View>
    <View style={styles.tableCol}>
      <Text style={styles.tableCell}>
        ${(item.qty * item.product.price).toFixed(2)}
      </Text>
    </View>
    
  </View>
))}
              </View>
              <View style={styles.paragraph}>
      <Text style={[ { fontWeight: "bold",textAlign: "center",marginTop:"10px" }]}> Total:
        ${cart.reduce((sum, item) => sum + item.qty * Number(item.product.price), 0).toFixed(2)}
      </Text>
    </View>
            </View>
          </Page>
        </Document>
      </PDFViewer>
    </div>
    
  );
}


export default GeneratePDF;
