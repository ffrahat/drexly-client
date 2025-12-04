import React from "react";
import { AiOutlineHome } from "react-icons/ai";
import { BiHomeHeart } from "react-icons/bi";
import { BsBagHeart } from "react-icons/bs";
import { CgMenuRightAlt } from "react-icons/cg";
import { FaHome } from "react-icons/fa";
import { FaCartShopping, FaUser } from "react-icons/fa6";
import { GoHome } from "react-icons/go";
import { IoIosSearch } from "react-icons/io";
import { MdOutlineShoppingCart } from "react-icons/md";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <>
      {/* Width Ads or headline */}
      <div className="mx-auto max-w-7xl">
        {/* Upper top */}
        <div className="flex gap-5 justify-end">
          <p>01979922268</p>
          <p>Seach Shorp</p>
        </div>

        {/* Ads or something */}
        <div className="bg-amber-200 block md:hidden py-2 text-center uppercase font-semibold">
          <p>Up to 60S% off</p>
          <p>SHop now</p>
        </div>
      </div>

      {/* Header */}
      <header className=" w-full md:sticky top-0 ">
        {/* Middle with seacth and nav */}
        <div className="w-full bg-[#1E6EBB] md:py-5 text-white px-4 ">
          {/* Fixd width */}
          <div className=" max-w-7xl mx-auto pt-2 md:pt-0">
            <div className="flex items-center justify-between">
              {/* Mobile menu */}
              <CgMenuRightAlt className="md:hidden text-2xl" />
              {/* Logo */}
              <h1 className="font-semibold text-2xl">Drexly Store</h1>
              {/* Search */}
              <div className="relative min-w-[400px] hidden md:flex">
                <span className="absolute right-1 p-1 top-1/2 -translate-y-1/2 border-l inline-block z-10 text-[#1E6EBB]">
                  <IoIosSearch size={25} />
                </span>
                <input
                  className="w-full text-gray-600 py-2 pl-5 pr-10 relative bg-white rounded-xs border-none outline-0"
                  type="text"
                  placeholder="Search in Drexly Store. . ."
                />
              </div>

              {/* Login , Register , Cart */}
              <div className="flex items-center">
                <div className="space-x-2 flex items-center md:pr-5 md:border-r">
                  <BsBagHeart className="md:hidden text-2xl" />
                  <span className="md:hidden inline border h-3"></span>
                  <FaUser className="text-sm"/>
                  <Link className="hidden md:inline">Login</Link>
                  <span className="hidden md:inline border h-3"></span>
                  <Link className="hidden md:inline">Register</Link>
                  <Link className="inline md:hidden">Sign In</Link>
                </div>
                <div className="md:flex items-center gap-5 md:text-3xl pl-5 hidden">
                    <GoHome />
                    <BsBagHeart className="text-2xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="block md:hidden sticky top-0 px-4 py-3 bg-[#1E6EBB]">
        {/* Search */}
        <div className="relative">
          <span className="absolute right-1 p-1 top-1/2 -translate-y-1/2 border-l inline-block z-10 text-[#1E6EBB]">
            <IoIosSearch size={25} />
          </span>
          <input
            className="w-full text-gray-600 py-3 text-sm pl-5 pr-10 relative bg-white rounded-xs border-none outline-0"
            type="text"
            placeholder="Search in Drexly Store. . ."
          />
        </div>
      </div>

          {/* COntent */}
          <div>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Distinctio, totam tempora. At commodi est maiores. Iusto dolorem atque, vel maiores pariatur minus corporis neque ratione deserunt accusamus sit qui similique obcaecati dignissimos aut quibusdam sunt consequuntur voluptatem natus nisi, consectetur doloribus suscipit laboriosam fuga. Ipsam nostrum, magni delectus autem facilis voluptatem voluptas quae totam temporibus animi. Quas earum neque quia ad doloremque magni sunt, velit culpa consequuntur eaque, modi expedita suscipit iste, quidem pariatur facere ea maxime magnam voluptate praesentium! Temporibus, perspiciatis voluptatem. Adipisci, nisi sequi vitae veritatis accusamus totam consequatur, repudiandae voluptates cupiditate officia ipsa! Facilis quis animi reprehenderit hic molestias temporibus fugit, doloremque, dolorem eius odio quas veritatis distinctio. Ut ad, commodi recusandae alias ex voluptatum, maxime laboriosam incidunt ea ipsam ullam ipsa eum repellat esse sunt dolor sit deserunt rem nobis! Molestias, necessitatibus saepe magni, minima amet tempore iusto dignissimos at perferendis modi numquam rem labore nobis inventore similique officiis assumenda voluptatibus placeat? Ab sunt ad rerum saepe aliquam rem animi tempora nobis quas voluptatum? Nisi, porro quae? Itaque, animi quas? Totam, at minus ex expedita laboriosam accusamus quibusdam quas facere iure, ad tempora, sit repellat quidem sequi. Doloribus perspiciatis adipisci cupiditate voluptas fuga dolorem placeat sapiente voluptatum, quas maiores ipsam aliquam fugit a consectetur! Recusandae voluptates commodi, quisquam optio officiis inventore odio hic consequuntur distinctio vitae nostrum similique corrupti alias ab nemo reprehenderit! Quae, sed consequuntur dolorem ab eveniet commodi possimus ratione explicabo! Asperiores quo harum qui magni unde dolores nobis natus numquam minus vel! Provident velit recusandae cupiditate suscipit ducimus beatae fugit labore ea possimus vel eligendi maiores incidunt obcaecati voluptas libero vero impedit, ipsam, quia, modi doloribus minus deserunt autem. Optio quibusdam natus molestiae laudantium quo quaerat provident placeat cupiditate nemo nostrum eveniet asperiores doloribus, a minus neque facere perferendis sapiente sit deserunt nisi atque, sunt excepturi repudiandae facilis. Omnis distinctio repellendus numquam esse, ullam temporibus modi vel possimus commodi sapiente aliquam quaerat perspiciatis ipsa corrupti, hic delectus accusamus nesciunt est harum obcaecati! Architecto delectus ea reiciendis officia atque repudiandae ducimus laboriosam iure doloribus corrupti animi tempora aut cupiditate molestiae quibusdam temporibus quasi, consectetur et! Optio odit iste facilis beatae vitae architecto rerum consequuntur veniam officiis ipsam dicta itaque atque rem, quibusdam ipsum dolorum inventore numquam repellendus? Id, incidunt odio ea, debitis alias possimus odit sit dolorem eius rerum obcaecati voluptatum expedita. Dolores ipsa, qui placeat deserunt corrupti, minima aspernatur pariatur quia neque quod et mollitia possimus eum eius animi, commodi obcaecati veniam consequuntur incidunt sunt! Cumque animi dolore non saepe at, ducimus omnis a corrupti magni doloremque, perspiciatis rem nostrum repudiandae facere consequuntur cupiditate magnam eaque mollitia provident architecto quas beatae veritatis error voluptatibus. Neque provident hic accusamus voluptate, nostrum dolores earum facilis inventore ipsa at consequatur a, atque, harum officiis? Dignissimos, dolorem? Minima eaque, similique at dolorum officiis ipsum nostrum nemo! Sint rerum, fuga dolore reprehenderit ipsum quos earum eum nam voluptatem commodi dolores exercitationem tempora consectetur adipisci dolorum officiis corrupti distinctio. Eveniet ipsa hic tenetur temporibus modi tempore recusandae obcaecati aut.

              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati laboriosam magni porro quo eveniet reiciendis saepe optio impedit quibusdam totam corporis autem vel atque perspiciatis dicta placeat exercitationem architecto quam rerum debitis aliquid nulla, minus iusto? Quod accusantium beatae soluta eius adipisci facilis. Repellat officiis voluptates, excepturi illum unde adipisci?</p> <br /><br />
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati laboriosam magni porro quo eveniet reiciendis saepe optio impedit quibusdam totam corporis autem vel atque perspiciatis dicta placeat exercitationem architecto quam rerum debitis aliquid nulla, minus iusto? Quod accusantium beatae soluta eius adipisci facilis. Repellat officiis voluptates, excepturi illum unde adipisci?</p> <br /><br />
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati laboriosam magni porro quo eveniet reiciendis saepe optio impedit quibusdam totam corporis autem vel atque perspiciatis dicta placeat exercitationem architecto quam rerum debitis aliquid nulla, minus iusto? Quod accusantium beatae soluta eius adipisci facilis. Repellat officiis voluptates, excepturi illum unde adipisci?</p> <br /><br />
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati laboriosam magni porro quo eveniet reiciendis saepe optio impedit quibusdam totam corporis autem vel atque perspiciatis dicta placeat exercitationem architecto quam rerum debitis aliquid nulla, minus iusto? Quod accusantium beatae soluta eius adipisci facilis. Repellat officiis voluptates, excepturi illum unde adipisci?</p> <br /><br />
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati laboriosam magni porro quo eveniet reiciendis saepe optio impedit quibusdam totam corporis autem vel atque perspiciatis dicta placeat exercitationem architecto quam rerum debitis aliquid nulla, minus iusto? Quod accusantium beatae soluta eius adipisci facilis. Repellat officiis voluptates, excepturi illum unde adipisci?</p> <br /><br />
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati laboriosam magni porro quo eveniet reiciendis saepe optio impedit quibusdam totam corporis autem vel atque perspiciatis dicta placeat exercitationem architecto quam rerum debitis aliquid nulla, minus iusto? Quod accusantium beatae soluta eius adipisci facilis. Repellat officiis voluptates, excepturi illum unde adipisci?</p> <br /><br />
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati laboriosam magni porro quo eveniet reiciendis saepe optio impedit quibusdam totam corporis autem vel atque perspiciatis dicta placeat exercitationem architecto quam rerum debitis aliquid nulla, minus iusto? Quod accusantium beatae soluta eius adipisci facilis. Repellat officiis voluptates, excepturi illum unde adipisci?</p> <br /><br />
          </div>
    </>
  );
};

export default Navbar;
