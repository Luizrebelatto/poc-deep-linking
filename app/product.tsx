import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons, MaterialIcons, FontAwesome } from "@expo/vector-icons";

export default function ProductScreen() {
  const params = useLocalSearchParams<{ id?: string; name?: string; price?: string }>();
  const router = useRouter();

  const productName = params.name ?? "Produto Exemplo";
  const productPrice = params.price ?? "199,90";
  const productId = params.id ?? "001";

  return (
    <ScrollView style={styles.container}>
      {/* Header com botão voltar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerIcon}>
          <Ionicons name="share-outline" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Imagem do produto */}
      <View style={styles.imageContainer}>
        <Ionicons name="cube-outline" size={120} color="#0a7ea4" />
        <Text style={styles.imageLabel}>ID: {productId}</Text>
      </View>

      {/* Info do produto */}
      <View style={styles.infoContainer}>
        <Text style={styles.productName}>{productName}</Text>

        <View style={styles.ratingRow}>
          <FontAwesome name="star" size={16} color="#f5a623" />
          <FontAwesome name="star" size={16} color="#f5a623" />
          <FontAwesome name="star" size={16} color="#f5a623" />
          <FontAwesome name="star" size={16} color="#f5a623" />
          <FontAwesome name="star-half-empty" size={16} color="#f5a623" />
          <Text style={styles.ratingText}>4.5 (128 avaliações)</Text>
        </View>

        <Text style={styles.price}>R$ {productPrice}</Text>
        <Text style={styles.installments}>
          ou 12x de R$ {(parseFloat(productPrice.replace(",", ".")) / 12).toFixed(2).replace(".", ",")}
        </Text>

        {/* Badges */}
        <View style={styles.badgesRow}>
          <View style={styles.badge}>
            <MaterialIcons name="local-shipping" size={16} color="#0a7ea4" />
            <Text style={styles.badgeText}>Frete Grátis</Text>
          </View>
          <View style={styles.badge}>
            <MaterialIcons name="verified" size={16} color="#0a7ea4" />
            <Text style={styles.badgeText}>Original</Text>
          </View>
          <View style={styles.badge}>
            <Ionicons name="shield-checkmark-outline" size={16} color="#0a7ea4" />
            <Text style={styles.badgeText}>Garantia</Text>
          </View>
        </View>

        {/* Detalhes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Detalhes do Produto</Text>

          <View style={styles.detailRow}>
            <Ionicons name="pricetag-outline" size={20} color="#687076" />
            <Text style={styles.detailText}>Categoria: Eletrônicos</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="inventory" size={20} color="#687076" />
            <Text style={styles.detailText}>Em estoque: 15 unidades</Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="time-outline" size={20} color="#687076" />
            <Text style={styles.detailText}>Entrega em 3-5 dias úteis</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="assignment-return" size={20} color="#687076" />
            <Text style={styles.detailText}>Devolução grátis em 30 dias</Text>
          </View>
        </View>

        {/* Descrição */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Descrição</Text>
          <Text style={styles.description}>
            Produto de alta qualidade com garantia do fabricante. Ideal para o
            dia a dia, combina design moderno com funcionalidade. Acompanha
            manual de instruções e acessórios inclusos na embalagem.
          </Text>
        </View>

        {/* Parâmetros recebidos via deep link */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            <Ionicons name="link-outline" size={18} color="#333" /> Deep Link Params
          </Text>
          <View style={styles.paramsBox}>
            <Text style={styles.paramsText}>{JSON.stringify(params, null, 2)}</Text>
          </View>
        </View>
      </View>

      {/* Botões de ação */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.cartButton}>
          <Ionicons name="cart-outline" size={22} color="#fff" />
          <Text style={styles.cartButtonText}>Adicionar ao Carrinho</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buyButton}>
          <MaterialIcons name="flash-on" size={22} color="#fff" />
          <Text style={styles.buyButtonText}>Comprar Agora</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 12,
  },
  backButton: {
    padding: 8,
  },
  headerIcon: {
    padding: 8,
  },
  imageContainer: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f0f8ff",
    paddingVertical: 40,
    marginHorizontal: 16,
    borderRadius: 16,
  },
  imageLabel: {
    marginTop: 12,
    fontSize: 14,
    color: "#687076",
  },
  infoContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  productName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#11181C",
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 12,
  },
  ratingText: {
    fontSize: 14,
    color: "#687076",
    marginLeft: 8,
  },
  price: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0a7ea4",
    marginBottom: 4,
  },
  installments: {
    fontSize: 14,
    color: "#687076",
    marginBottom: 16,
  },
  badgesRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#e8f4f8",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 12,
    color: "#0a7ea4",
    fontWeight: "600",
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#11181C",
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e0e0e0",
  },
  detailText: {
    fontSize: 15,
    color: "#333",
  },
  description: {
    fontSize: 15,
    color: "#555",
    lineHeight: 22,
  },
  paramsBox: {
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    padding: 12,
  },
  paramsText: {
    fontSize: 13,
    color: "#687076",
    fontFamily: "monospace",
  },
  actions: {
    paddingHorizontal: 20,
    gap: 12,
    marginTop: 8,
  },
  cartButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#0a7ea4",
    paddingVertical: 16,
    borderRadius: 12,
  },
  cartButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  buyButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#f5a623",
    paddingVertical: 16,
    borderRadius: 12,
  },
  buyButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  bottomSpacer: {
    height: 40,
  },
});
