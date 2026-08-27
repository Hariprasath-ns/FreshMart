package com.example.myapp.config;

import com.example.myapp.model.Category;
import com.example.myapp.model.Product;
import com.example.myapp.model.User;
import com.example.myapp.repository.ProductRepository;
import com.example.myapp.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

        private final ProductRepository productRepository;
        private final UserRepository userRepository;
        private final PasswordEncoder passwordEncoder;

        public DataSeeder(ProductRepository productRepository, UserRepository userRepository,
                        PasswordEncoder passwordEncoder) {
                this.productRepository = productRepository;
                this.userRepository = userRepository;
                this.passwordEncoder = passwordEncoder;
        }

        @Override
        public void run(String... args) {
                // Seed admin user regardless of products
                if (!userRepository.existsByEmail("admin@freshmart.com")) {
                        User admin = User.builder()
                                        .name("Super Admin")
                                        .email("admin@freshmart.com")
                                        .password(passwordEncoder.encode("admin"))
                                        .role(User.Role.ADMIN)
                                        .build();
                        userRepository.save(admin);
                        System.out.println("✅ FreshMart: Seeded Administrator Account.");
                }

                if (productRepository.count() > 0)
                        return; // Only seed once

                List<Product> products = List.of(
                                // ── Fruits & Vegetables ──
                                Product.builder().name("Fresh Bananas")
                                                .description("Sweet ripe bananas, rich in potassium").price(29.0)
                                                .originalPrice(35.0)
                                                .imageUrl("https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400")
                                                .category(Category.FRUITS_VEGETABLES).stock(200).featured(true)
                                                .unit("kg").build(),
                                Product.builder().name("Red Apples").description("Crisp and juicy Fuji apples")
                                                .price(89.0)
                                                .originalPrice(110.0)
                                                .imageUrl("https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400")
                                                .category(Category.FRUITS_VEGETABLES).stock(150).featured(true)
                                                .unit("kg").build(),
                                Product.builder().name("Tomatoes").description("Farm-fresh vine tomatoes").price(40.0)
                                                .originalPrice(null)
                                                .imageUrl("https://images.unsplash.com/photo-1546470427-e26264be0b0d?w=400")
                                                .category(Category.FRUITS_VEGETABLES).stock(300).featured(false)
                                                .unit("kg").build(),
                                Product.builder().name("Baby Spinach")
                                                .description("Tender baby spinach leaves, washed and ready")
                                                .price(55.0).originalPrice(65.0)
                                                .imageUrl("https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400")
                                                .category(Category.FRUITS_VEGETABLES).stock(80).featured(false)
                                                .unit("pack").build(),
                                Product.builder().name("Mangoes").description("Alphonso mangoes — the king of fruits")
                                                .price(120.0)
                                                .originalPrice(150.0)
                                                .imageUrl("https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400")
                                                .category(Category.FRUITS_VEGETABLES).stock(100).featured(true)
                                                .unit("kg").build(),

                                // ── Dairy ──
                                Product.builder().name("Full Cream Milk")
                                                .description("Fresh pasteurised full cream milk").price(65.0)
                                                .originalPrice(null)
                                                .imageUrl("https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400")
                                                .category(Category.DAIRY).stock(500).featured(true).unit("litre")
                                                .build(),
                                Product.builder().name("Greek Yogurt")
                                                .description("Thick and creamy natural Greek yogurt").price(85.0)
                                                .originalPrice(100.0)
                                                .imageUrl("https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400")
                                                .category(Category.DAIRY).stock(120).featured(false).unit("400g")
                                                .build(),
                                Product.builder().name("Cheddar Cheese")
                                                .description("Aged cheddar with a sharp, rich flavour")
                                                .price(220.0).originalPrice(260.0)
                                                .imageUrl("https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400")
                                                .category(Category.DAIRY).stock(90).featured(true).unit("200g").build(),
                                Product.builder().name("Salted Butter")
                                                .description("Creamy salted butter, perfect for baking")
                                                .price(75.0).originalPrice(null)
                                                .imageUrl("https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400")
                                                .category(Category.DAIRY).stock(200).featured(false).unit("100g")
                                                .build(),

                                // ── Bakery ──
                                Product.builder().name("Whole Wheat Bread")
                                                .description("Freshly baked whole wheat sliced bread")
                                                .price(45.0).originalPrice(55.0)
                                                .imageUrl("https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400")
                                                .category(Category.BAKERY).stock(150).featured(true).unit("loaf")
                                                .build(),
                                Product.builder().name("Croissants")
                                                .description("Flaky, buttery French croissants — baked fresh daily")
                                                .price(60.0).originalPrice(null)
                                                .imageUrl("https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400")
                                                .category(Category.BAKERY).stock(60).featured(false).unit("pack of 4")
                                                .build(),
                                Product.builder().name("Sourdough Loaf")
                                                .description("Classic tangy sourdough, stone-baked")
                                                .price(120.0).originalPrice(140.0)
                                                .imageUrl("https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=400")
                                                .category(Category.BAKERY).stock(40).featured(false).unit("loaf")
                                                .build(),

                                // ── Beverages ──
                                Product.builder().name("Orange Juice")
                                                .description("100% natural squeezed orange juice, no added sugar")
                                                .price(95.0).originalPrice(115.0)
                                                .imageUrl("https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400")
                                                .category(Category.BEVERAGES).stock(200).featured(true).unit("litre")
                                                .build(),
                                Product.builder().name("Green Tea").description("Premium Japanese green tea — 25 bags")
                                                .price(140.0)
                                                .originalPrice(165.0)
                                                .imageUrl("https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400")
                                                .category(Category.BEVERAGES).stock(300).featured(false).unit("box")
                                                .build(),
                                Product.builder().name("Sparkling Water").description("Natural sparkling mineral water")
                                                .price(35.0)
                                                .originalPrice(null)
                                                .imageUrl("https://images.unsplash.com/photo-1564419320461-6870880221ad?w=400")
                                                .category(Category.BEVERAGES).stock(400).featured(false).unit("litre")
                                                .build(),
                                Product.builder().name("Cold Brew Coffee")
                                                .description("Smooth cold brew concentrate, ready-to-drink")
                                                .price(180.0).originalPrice(210.0)
                                                .imageUrl("https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400")
                                                .category(Category.BEVERAGES).stock(80).featured(true).unit("500ml")
                                                .build(),

                                // ── Snacks ──
                                Product.builder().name("Mixed Nuts")
                                                .description("Premium roasted mixed nuts — almonds, cashews, walnuts")
                                                .price(250.0)
                                                .originalPrice(299.0)
                                                .imageUrl("https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400")
                                                .category(Category.SNACKS).stock(150).featured(true).unit("250g")
                                                .build(),
                                Product.builder().name("Dark Chocolate")
                                                .description("70% cocoa premium dark chocolate bar")
                                                .price(120.0).originalPrice(145.0)
                                                .imageUrl("https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=400")
                                                .category(Category.SNACKS).stock(200).featured(false).unit("100g")
                                                .build(),
                                Product.builder().name("Potato Chips").description("Classic salted crispy potato chips")
                                                .price(50.0)
                                                .originalPrice(null)
                                                .imageUrl("https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400")
                                                .category(Category.SNACKS).stock(300).featured(false).unit("pack")
                                                .build(),

                                // ── Meat & Seafood ──
                                Product.builder().name("Chicken Breast")
                                                .description("Boneless skinless fresh chicken breast")
                                                .price(180.0).originalPrice(220.0)
                                                .imageUrl("https://images.unsplash.com/photo-1604503468506-a8da13d11bbc?w=400")
                                                .category(Category.MEAT_SEAFOOD).stock(100).featured(true).unit("kg")
                                                .build(),
                                Product.builder().name("Salmon Fillet")
                                                .description("Fresh Atlantic salmon fillets, skin-on")
                                                .price(450.0).originalPrice(520.0)
                                                .imageUrl("https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400")
                                                .category(Category.MEAT_SEAFOOD).stock(50).featured(true).unit("kg")
                                                .build(),

                                // ── Frozen ──
                                Product.builder().name("Frozen Peas")
                                                .description("Garden fresh peas, quick-frozen to lock in nutrients")
                                                .price(75.0)
                                                .originalPrice(null)
                                                .imageUrl("https://images.unsplash.com/photo-1590868309235-ea34bed7bd7f?w=400")
                                                .category(Category.FROZEN).stock(200).featured(false).unit("500g")
                                                .build(),
                                Product.builder().name("Ice Cream Tub").description("Creamy vanilla bean ice cream")
                                                .price(220.0)
                                                .originalPrice(260.0)
                                                .imageUrl("https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400")
                                                .category(Category.FROZEN).stock(80).featured(false).unit("litre")
                                                .build(),

                                // ── Personal Care ──
                                Product.builder().name("Shampoo").description("Moisturising shampoo for all hair types")
                                                .price(199.0)
                                                .originalPrice(249.0)
                                                .imageUrl("https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400")
                                                .category(Category.PERSONAL_CARE).stock(150).featured(false)
                                                .unit("400ml").build(),
                                Product.builder().name("Hand Sanitizer")
                                                .description("70% alcohol instant hand sanitizer").price(79.0)
                                                .originalPrice(null)
                                                .imageUrl("https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400")
                                                .category(Category.PERSONAL_CARE).stock(300).featured(false)
                                                .unit("200ml").build());

                productRepository.saveAll(products);
                System.out.println("✅ FreshMart: Seeded " + products.size() + " products.");
        }
}
