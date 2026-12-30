/* ================================================================
   AquaValis — plataforma de avaliação da viabilidade econômico-financeira
   de projetos aquícolas (TCC · MBA em Engenharia de Software, USP/ESALQ).

   Idiomas ativos: pt-BR, en-GB, en-US e de (alemão).
   Motor de custos no padrão Martin/CUSTAGRI (COE → COT → CTP).
   Caso-base do viveiro (regressão): CTP US$ 63.097,47 · VPL US$ 7.855,48 ·
   TIR 18,40% · TIRm 13,66% · payback 4,43 anos · RBC 1,26 · IL 13,32% ·
   MB sobre COE/COT/CTP 30,7% / 15,4% / 7,3%. Confere com as Tabelas 2, 3 e 5
   de Castilho-Barros et al. (2020), 3 ha e 700 g. Lá o índice de lucratividade
   é medido sobre o CTP (6,77%); aqui, sobre o COT.

   Fonte recuperada do build aquavalis.html (versão de 10/09/2026, quatro
   idiomas). A conversão de volta para JSX foi verificada: compila byte a
   byte para o mesmo programa do HTML. Os comentários internos do código
   original não sobrevivem à compilação e, por isso, não constam aqui.
   ================================================================ */

import React, { useState, useMemo } from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
  Cell,
  PieChart,
  Pie,
  BarChart,
} from "recharts";

const LOGO_SRC =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwQDAwQEBAQFBQQFBwsHBwYGBw4KCggLEA4RERAOEA8SFBoWEhMYEw8QFh8XGBsbHR0dERYgIh8cIhocHRz/2wBDAQUFBQcGBw0HBw0cEhASHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBz/wAARCADcANwDASIAAhEBAxEB/8QAHAAAAQUBAQEAAAAAAAAAAAAAAgABAwQFBgcI/8QAQRAAAgEEAQIDBQYEAwcDBQAAAQIDAAQFERIGIRMxQQcUIlFhFSMycYGRCEJSwaGx0RYkM0Ni4fAXJTRTcqLS8f/EABkBAQADAQEAAAAAAAAAAAAAAAABAwQCBf/EADARAAIBAgQDBwMFAQEAAAAAAAABAgMRBBIh8DFBYRNRcYGRodEFIsEyQrHh8RVS/9oADAMBAAIRAxEAPwDx53PzqFmPzomNQs1AC5+tQsT86J2qJm3QAsfrUTGiY1GxoAGqJqkY1ExoCNqjapCajY0BGajapDQNQERqMipTUZoCMigIqQ0BoCMihIozQmgAIoCKkNCaAjIoSKMihNAARQ6ozTUABFCRR0xoANUBFSGhoD1JmqJmpmao2agExqImnLVGxoBiaBjTk1GTQDMaiY0TGo2NACTQGiJoDQBQW095MkFtDJNO++Mca8mbQ2dD8gT+lXOosDd9NZEWN5JbSSmJZRJazCWNgSykBh2JDI6n5MpFU4bia0niuLeV4biFhJHLGdMjA7DA/MGq3tEuOoOoLqHqVBZQ215dXOobYEcZz4ckwO/IO0hlVRsDm+qrbkpruOklbqAe9Aawsfm5JPu50KSDzBrYScSDtVhyEaA0fIGgJqACaE0RoTUgE0BozQmgAoTRmhNQAKE0ZoTUgE01OaagBIoTRUx86A9FZqjLUJahLUA5NATTFqAtQCJoGNItQE0AiajJpyas4uyjyV/DaS39pYJLse83jFYYzrtyYA6BOhvWhvZ7A1DaWrHEpE1ujovOtiJMqLBzYpZtftIjCQpCO/J1Ulo9qGYFwoIHY+VUc1i7rp2+ls7uIx5CzceNG3FgD2I15hl1o77hgfkam6u6shzuRsrrE4hcMhxos7xLa4JjmPJthBoFYuJ4+GxYdh6CuJOTtl4HSS5movs3ziWLXV+sONWRAbNbpiTeyGN5BFHwDafhGzafj/KP5hVeH7GyXQOXxmJvHv8AqCVYs3ZwtbOnHwIys8W+RVuUczMvHuRH8Wuwrz2+62u8WuBjhd3yeFvrqfnKSyzCRYVQEepCoR5+orsugc51V7Eru0uy8Eti0drkpLea1VmaGVO5jLrzjcL4ibUgclI7iqZqq0+/ly4ep3HLc4zJWV1ijeR5Cya1y2Ol4zwSDTROrDkpHofOrk/Z5ASQuz5n03XoGd6Iw/R1pns9Nj8xl8da3MQjmykpjgzZu0kKMCqIwdGCu6hmBAYFh2Ncd017TMRJf3jZPF47B3/uItbW/s8YLuGCYTF2la2kbiXaMiPkNkcQdbJI6jWzRvFXDp2dmzmMDkZ7+wnMpT7qVY1KDWwFNNk7+e0ubFIiD4zlWDd+3atq+zi5vJXzw3UF5bxeEiXcWLjx7XB0xLPFH25Det+ZAFQmJOHiMilyeKkjyHYn/HX7VdFtpNlbVmDeXMVmsTSuqK7cdsfoT/apAwZFcEFW3rVcx1hc8oLaDZLly4H01r+9a2OvbUWsMEbcBEgUCTsfqf32a6IL5NI1HArGJnkGnlbnrXdV1pR+3c/n9Kre/wAQuJIPEBePXIfKgLRoSKQkVh2NImoAJoTRGmNADQmipjUgE0J86I0JoDuy1CTQcqYmgHLUJamJoSaARNCTTE0JOgaAfW1kbYCopdmPko+Z/wAB+ZFegWfs5nuesbno+wyuO+2UgtLj/e2aEzRzxJKQg0eTRo4LIDybR4hvKuXwWRzOEyKJiF8e7vk91lsGg94jvEfsbeSL/mBu3YdwdEEEbrH9uN31bbda3GWyvTV50uuSNu9opdmCC3hjiCxzD1Uxg+fIbG+9Z6kp58qdtH66cjuKVrsq9Q5Bchlrm16CwVxLiLVTGLidG94u3TfiXLJ/y19eP8qqNne6bp7py7vcVkrqfJwLbYpBPdXMoPhl3bUcC8fiZpGBUBdHXI/CF3XfdK9cdQdf9M3rJiVTLXlzHY5fJ4oFcnnIiORhjGuETcFZppvhBATlsn4t3CYm762w17PF0g9gOEWKuOlFBtCs1q/3U9tcuNR8RK6yNPyBZyvxF1C0uvKCytcOt99Pe3AtVNS1PMcdn8rd5/EZlcnb2EdsDa+C1mjxYhWIEjW8eiFZR3DaLE6JJJ3Wr1Bmcr1VZZnKZG2v5bnHeJeyLcbaSHHTFAiMWPJjG5j+exO7eQrX6VTEZvqpYcxgLKGxyscmJfGpI0BsZ1HCAmZfjEgkUJJId8vEJI0AK28Le2HUedwz2WM6juHlwV9gM5ZXyxRXD2saNGkwuHKwuYgVjLsV/wCEhK+dJ1FGV1Hlv8+wjG64nGYXGwZH2bR2Vxi87Pb2WY8eSHCRLcXNzNLDqJ3UjUUccakDzLvI/lrdcd1d0DadL9Q3+Lnke5midZDIymJ1WSNJFR02eEihtMuzpga6/KZC0xD5/NYLDgWODFvi7qB+oJpZLlpGcLP41qY1Kjhx4qSvcHv51y/UVtjsLj4b6ZWsstk7OO+hw+OgaS3t0fshkmllLl3A5EKDrY/IdU5Wm+58uuj34icbx6ow7O1jsPFSEEKzA9zv0/71akQuiOJHRzv8J7a/I/XdAenurHx8eSjsLQxzW/vi2nvMZuTb/wD1vB5eJw0Cd8fLv5d6iSWcxRNIicuA2qHy/fzrVGUZfpdyhxa4oxMxhrzI3LzI8b+Gijj+H59h9fM1d6ftJYoTJcqQ6HigYdwfU/oP8T9K1VmXtGdo/mVYaJP/AJqsS4yNxNmVitm+5gHGT5MfWuiDdYyhGERAbXm/cL9f+1cfZYi8fIlHDe8Ek9j5/Xfy+tdcbhWKQ7VWA5cN9z6b/tWJeZe4N4sVgNrGdSSeh/6d/KoBrTWMtlGrJIZlA+Pto7+Y+lKK4DgVk5LqSdIfdokZbpxot/SPp9aqWt3LaiNZh+IdmHrUg6fe6VVYLgSAd6sb2KAVMaemNACaaiNDUMHY8qEtQbpt1IDLUJNCTTboByakgHdn2AU/CD6t6dvkPOo408SRVJ0Cdk/Iep/at3pTFSZ3qbHwW1nlZuMondcPCst1HGhDF0Vvh2vY/FofOok0ldjibWFNj0kuCyN9m/dH6sxeTs7bIQQSMMTdD7oMzDuW0e/AFlWXY32JpwDpTA9OR9PZrMWeSxd/nLC7ybdPpJdWuKt0EivIz8QBNNz8PS9+KbOyAK7Pr9Z8zhzf9X43J2WKyk0L3EcISS46fykUfhrJDFy0beeJf+Fte6FVO0XeTisquF6m/wDT3HdHR9b4w8JM264x2mkvGB8MoDsI0CPw4SHiXMoYjYI83tHNZufly69OHXjwNKjlMDMdHXvSNjl7bDNIOjL/AB6ZnMGC8cYu4RZyIraC6PxyHTLGfJi2/h+EV0/SMuafLN1tc5KyzXQ1/CtzlJ75RHa2BhAKW7RPz8OaFyPAADeJyH4gza5hrC/y91lcfadOwZLpaKT/ANvisra7x+JyWQDIga5DScY5I1d10GVS448mHnudLz4LprrjK2EeNucb0pmR7ri8rYtLJGxjLJO0Xi81+PckRlXkYgWZAAxNRJ5ou+r8PD3+Oh1a3hv2A9pkP+0TQ5vGXV7kXtsPb5K5cWG5MraeMQ00txFpEuDy48FUhFTiXLKatWV9hsR19i8li7zNZDHYnH2tnZ2P2VHPFc280bcdzGTw1MhkkLGVQOXmCBR3GLyOG6evLPp69ylr07ir9ry7nwl3KVtpmYiW2sZCRziRJI1kll2vIDiOTaJYfLWOGs8phYMW0/TssCvZ20M7t4kNxGVuILhncASkqA0nFmTjpFAZdVpSkrR14ry0369xZeMXqPaKc71H1XfTWVp7je4u1nuWvposwckq3DKtxyEkECGNovD0NINeR8z4rneqbjqe7ntbOws7rHlRFZXl/YpHc28ZPIxoYzxVQxcKPi4g6Br1HJ9SZRLhLq0jsMXcC1jtJGsLcEyIioFBaXnpQY1KqoUKd6GyTXnNxbrE0h7lnZnYnzZidkn8yTWyhQcXmmvAoqVU1aJs5ro03/Slj1XcyiPMw4+IXEURUrLErLBbL+Lmk0kQ2Bx4uq+YO65S+sbzD3CQ5WwusfMwLLFdRFOQHyPkdHQPft60rmSWW/8Af5J5nvAYiszSEsvhgCPR9OIUAfLVa9r1LYgTQ5DEiS3vJ1lult7l4onYHZk8IA6fzHwFAQSNV3FVKfVfx0OW4T6M51l8YFTo8vUjY/OoY7eCyDvHFpfMgd2J/uaO0f3k3EiwR2rM5ZbaNmKIv9KliT+pJqdwU12IOvXzFaEUlC0x7LcPe3emu3GlTfwxLry+p1+351Hezx2ARI05SP2jiQdyf9KWQy8dgQhZTI3YD+n6n6VJHbxwu0mzJM4+KZvxMPp8h9BUgjg6YuLnldXlwBckfBGndU+hP+n71bjgjiUqF3scSW8z8x9Kq5DqZ8dGsEcXO4I7M34QPTt6msf7RyDQmW4dgkj/ABSKNMN+n0oC8Jls7trct5d17+lasUoYDvWDcQw+4NJBGFkjPPl5s3z2fOrOOuxKg70Bt7pE1Gj7FFugHNDunNCRUA6nlS3Qbpt1ID3TboSabdASpE0wfRAAHc8uPn9a9F9nGCkl6dzcd3DZ3rdRSPirSxmgnZ7wW8PvcsXjQSKYeWo9OA5LIAV47rgPAuIYkDQSKZQsoBXRKEHi2vke+j66robRoZcRj851DcZH7M6amXF4rH4txayy3d00kzO85DcAFRiXCljpFA7bqivdwst7Z3Didr0DJj8HjLrqDprop4opZVsLu3zXUCLAoDwtto2t0+JJJIeLO20cg6OjXsWN6D6i6tsMjewZ++x9zYXF1Y2M6sbeC8DgCTISWsX3TyMZJXjddA7VmBIry/PZ6w6gxeEwOfmvZ8NcSGIT3uTe9F3GsE154nvKRh/AL+5qWKBkWNuWuJNe4fw8xRY32aWcFhaYqC398nJTG5E3kA2VJKykknZ8132rwcbWlCHaLjfx082b6ENUj5J6hit+k+nL3pzF3MOYymMF9ipZiqxzY7HrLxmL8GAYO8p4c1crzZgfQX0scL0LiLvAYTqnNLYZyyW7vBLAsj4y2dAV2init3MWEKklNKSSdONed9f56bB+1/rm7F9e2pXN3apJZni4++Y/Mdvputjo23OTxPVM7faV/ibya3lluEZIrhpog7uVEpPiFQ5LKCexB2NCvTjH7E5Pufrby09ylvWyR6jZ3VphIg3RWYS3xt6sSQWE0CytbtCP/lmNj91cIWCiRuXN2ZwoVV1cwnTN1lJYcXiLSW5uOOwvIsQN93dz9TssT3J+dctjchAQ88VulrA5LxwK3IRJ/KvL1IHmfUkn1r6z9nOEsujugYsreOElurYZK9mI/AnDmB+Sr6fPdcYrELA0cyV5S3r4EUqbxFTLwSPKov4c7zIRc8hnobZj/JbW/i6+nJiN/tXP9R/wp5mO1M2Gz1peTgE+7XUJgJP9PiKWXZ+oA+orx/2l/wAT/VvVuSmONyt5hsQWPu1jYP4T8PQyOPiZj5nuAPIDtupfZZ/Et1f03l4oep8lf5rpmXazw3DeNPCNfijc6JO9fCToj5edUOH1NR7TOr/+be3D8+ZYpYRvJZ27zjs/hsh09lLnF5aymsshbnUkEw0w35EehB9CNg+ldh0D7ID1/g5cmM0LER3LW5jNt4n4VU8t8h/V5fSi9s3tuwPtLtrC3sunLy0vbB/uchczRh/CP4ouCg7UnRG2+Ejt5mvTP4cpPF9nt452VGTm328/u49VbisVXhhFVayyv0fyMPQpSr5L5onMJ/DTPbzK8fUvIje9WPb8vx+tR5H+HybwpIo+plWXXZksidf/AJ/41hddX3tnPVObjxLdTHDe9zLaCBT4Rh5HXHt5aNY9lfe2lk8K4/2qJB2Ay/Dr9RqqYSxcoqTrx9vgtksOnbsn7/Jz/VfsHzHTtqMkL2K9s1Xxbj4Ck0Kctc2XvtdkDYJ1sb1XOzY28kEVtZSxoAnxSSdiAPl+/wCdfVl7k72y9nUs/VJT3wY51vD24tKyFQO3YsSQO3bZOq+U7LJnxYR2JHwsd9z20a2fTsTUrxkqmtnx7zPjKEKTjk5rgQv05Bi7aW8meS7ljHJgOwI9fPvWNc5e7ykbW1vAkUDdiqjZP5k/2rsppbm6ieOK1Xi6lSZn0O4+Q2a4TGZT7MLhofEbfYE61XomMGGad4ZIxIysoI4gef51JiXZDr0qJLxp72WVY40aVuXEb4ip7VDBcvExHow15d6A6WGTYFWAaoQHsKuKaAlpiaYGlUA6PlS3Ue6XKpAe6W9DfyoN0t0B6PBHgLyzt8Lm+vemXsol1Z3UrXMVzjSRsgB4AJIie7RFvPbIVPnidJYb2lQ5PIT9J4yXJ4GZRE9zDZx3uPupYnbhInjLwbiSdNoEbI7dxXG3VhPOxZrc8T5F3Vdj9SK9C6c6LX2o2XSOCs8yto2AguYr+II0nEzXbNCo7rHycOdcmG/IbrHVj2Su3o+N1ouuli+n97tbUg65nzuA9pPTuY6mtobP7SxU1p4eRvCuoxE1s7ySwqQrspJBVAByVdaFfWfsPsoOnehPsiKOGGW0vZ1kjgu2ulRjwbXiMiE9iPTt27mvk7qfpnF2lljrAY2XLYfp6PKXDTR5WCFWieeBQPFiEgMiu7BolAIDKd+dezez3219NWnS93dZi4tcPdSX0ry28Mks/Engq/ERvbADQOh5+VeRj6cquHWRX15edtDdh2o1Hn03qfKfXyNd+2vqy2DweHNnLssbiNZEjQSsWdgfkoJ0NeVauPNhcizvMbPLa6jurjFWTxI3FFU+M7PvSs5R+KgMBxA35V9Y3vtX9kFjfzjI32AS4l2XkewLvISSG5MIzy77BOz5HdV09rfsTWVi2S6eSJY+MQGNbybfILqLsPMEeuzXSxtRRVqUtFvlvUl0I6pzW/M+abLIolusUbjwwgQaO9DWhX2p05lLf2h+yCztI5AqZHEtjZmVu8LiIxP2+hG9eux86+Svbt1t0ZmOosHL0bPYSWaWckdx7lbmFRJ4u12Cq7PH1ofZZ7Zst7NL5zBH79hrlg9zYMwHI61zjYg8X1+hAAPzGnGUJ47DxqQWWS1szPQnDD1XGTuu88ZznRmX6L6ovML1DaPa5K2bjxf8Mi+jofJlPmCO1dT0Z0Vfda5mHE4qMPMw5SykEpboPN3I8h6fUntX1zL7dvZH1lEB1Bc2gTipW1z2OLeE3ffE8WX5d1PfVZOX9v8A7J+kLNIsHd2k8Shi9nh7Ar4h18Pcqqjv6k+VV/8ASxLjk7B5/O293LVgqN8zqLL7nzX137Jcv0XZNeZGXHyW4nW3+5mJfmwJA4kfIE+fYV7P/Dk4g9n12uzs5OX0/wCiOvnz2pe2LI+0nNx3MsK2mOtuQtbGNuQj5a5OzfzOdDZ0OwAAAr032Ie0nprpvoy5s8zmbeyvDfSzJHKrnalUAPwqfkf2Nd42FeeDSqK8rrgRhpUo4luDtG3MudY/xKSYDqXL4c9MR3HuFzJb+M18VL8TrZHA68vLdYsH8Ts103EdLRAL3JOQb+yCu4vPaF7NL2czz5XDzSPtnd7IlmJPmSY9k0w6t9miwLcNNhBAzMiymxJVmGtjfh/UfvWKCoqKUsO/c1PtG3asvYVk+D9s/TS3+Qxk8PCdoiBOwaGRdfGhXQYfEO5HbvXzH1PiJei+q8liJZzL7nNpX1rmpAZTr0JBHavpu99rfQ2MsSttlY5UiU8LbH277Y73ofCFH69u9fLfV2bn6p6lyOZmtzEbuTkIwd8FAAUb9dACtv0yNVTl9rjDkn/ZlxzpuMdU5c2joIs/BDGD4c8h89In+tcbPbPdXs5ijZFZyQH7a7+Va1qkgUfCf0qeKaGNQzuqlmYjZ+TEV7J5piiJce/G4/HrkOPftSkvUnu4XjVl0OJ361q+729/fTM4WSNY1CkN69/lQXlja2UPiohB5Afi3QF22fYFXkPasuzmSRRxNaMZoCcGnJoRT1AN7dLdBulupAe6XKg3S3QCmu4YX+8ljQnXZmANdv7MMhbT3qWM0GYVbHPY/qKOfH457kXPgKym3YAjiT5ox2oJbeq4lH8M7UKrf1BQG/fzrs8LdZ/qHA3sV11tlsbgsNFFbxW0d94EAaQvw5kEEqODEqAztyHEedZ8THNCxbRdpXPQOiOk1XCYa1y0fTePus91ZdySWeTt0vpLiJ44XWBWjDBJOJYd2QgsvceVYmHw+E6qw91kstlLfEYzJzX2JxtnLJBA0MUciuJblnblJMPu1+BWIC7IPkfPbrrzG4Lp/H47Cvf5SayaaS3vJZ3t7a1uH7GeKIfeF1AADSMB8IPCpMVkurbhcrftmbnpLAXExe7uHnklmu55EDMIojppHYHl8IVQH+JwCKw9hUTbva+/Hu66GuNWHDfwbth7Pcf1T090nD0/khJNkLuC2nufDtpkxRuJGPgSnl4ysCDxPhqrk6BGxUeT9lnTk2Rx1tY5y6yOJSC9u7/w7yza5tvA4gSSSeL4UcZEnYd2DDiVOwa5m1teoOr+n7NMbk8jZ4y3vCbeK/ujFAYoyoWWJx3fwWYrobIBTjtu1X+qb3rC26hsry26nyuRyFnbNw8aUwyzRsNSmFgSD3HxJ3YEfECQQJ+9StmXPbJ+1rg+Rby/sl6c6Ui6rvMlnck9riZcell7vaxPJc++W7yxh9vxTiVAZlJGtkA7Fb+A6Q6TxHtWw/R97cZHJ5C1untspFdWaJZP/usjkxEP4hCsF1yHxAb2PKvGess5m7rGh5cxkL/HZd0eee5ufGM7wrxjDH5ordt9/iNRx+0zrJxjfE6mybfZp3aMZyTEeBTYJ7khWKje9AkVYqdecP18U13a2t3d9ypypQlrHmnvysdtN0Xjsnc9CrhL7I39l1VyRfeLaOK5jMc/hSniHKka242fIHdW7j2Y4PA+2ro3GQRvkel8pfWTRTTkSwXkbsviKkqhVlQcgCQBokgjtXmNr1Ll7IYj3fKXcRwzM+PKScTaMzcmKEeW27mrd/1/1LkL3H3tzm7uS6xsxuLOQlQbaQkHaaAC91B0O2xvW6tdKs3bNpZr14emnucKpSXLmv7/ACd7aeyTpzIW1hJJlr+1ymbfL+528NrG9vEbNmIDsWDaZV12BOzWTN7N8MmMMC5bISZ6HBp1BMqWyCz8BlVzEr75cwjD4iOJb4a5TEdQdR5DJ4u3ts7cQyWhuWtnd/8Ag+MCZuPbzcE7HrXY3dtlB0fL0/BmchLbhAEikmPBgDsR8R5IT/L3G9GipV1+/d307rfJLqUX+3enXvuTX3sXxtnk7KBMhkLq3yd9JJYtCsKtJjUtxM1wxdlVT8ar3IA4v56AO4nRmBwOOz6XGXytxZ2vTyZjFNEI28AS3Co2+L8WbmoGxtSjMexAFeRY3qHMl7Sc5LIe94eLwLECQgQL32oO/hA2fhHnvv2q7B1r1A98LuXO5D3/AMA2omeU8vBJJMff+XZJ0e3yriVCvLRy3/n5O1Wox1Ud/wC/g6/JdFYu2jyGZzWVvfcbWDGx8MfZReLJNcQeJ3XYUKoB+I92OvXdWI/Zfjba6Njk8teLdPm/saFra3Ro2JiSRHcMwK/j7gb1XG2fUWesb1rq2zF9DdSRR25lSXRMaABFPoQoA1vy12obG5z02QVIsreKltee/tKZCSLrQHiAnzbQHeulRr2sp79DntaN7uO/UiLQwicc08SEsGUH1Un/AErn+MlwkRVWKqgXYHr5n/EmtfqHGpj4hI8vivO50rjbEk7Yg/8AnnR2k0MFmzIPwL2U+e/QfvWxGRmVHDkLJBcxQBophoEjZOvp51WvslNdwiGSIIVbZ1v/ACrqL2VGaGKNwywxKux6nzJ/c1zuRuh76EPdUXX61IAxRYN663XSxHYFY9oq9iK14T2qAWBTk0wpVINoGn3QA0t0AW6W6He6W6AaWJJkKSGQIfPw24n96t4S5+yQ1natbW9jdMouFuYPeYX0ezyIQS5XuQR3HfWtndXzqIxpvbsZD6JrSL+Y/mP59voaiUVJWZKbTujrOrMh0p0RhsffdGyYe/zkkjRT3bL4ojVFULcwQNtIWkJbYk5OpXYCiufNiliy9R9YyTZXMZBFe2w5uGaW5D6KyXUgPJIz2IjB5uP6F0xwnsreLkiRqoclv19aawt7aK6t7kxc4UcMQjcS4330dHWwNctfvVMaOVWvf+Tt1Lvgeg3dhf5BocvJe2l5KZfdY5YG8H3Uou/Dji4r4SRqdkqOCA7332ad/bR4qyf7Lvob6aK0S8VJk4x27SKP94RWGn1Gda8xsEg67VLvrhppbBFsmhihPGWKBuHGPZKpC38irvkN7Lvtn2NAY9/kJczmWjeOSTD2AVJJoYuOoi/4wh/BvZ+HuqknWgRVWWbaUlZb3y/BdeKTcXdnQWdrDlJ7C0zDR36yWEsmTn5ALF2LRSvx1yeJO50QTzC79K5HFdB/aozK4xnniiIFrcThol3sEqQR+Lie4JGvTdd5fdQpfZGLCSY6VZMg6wm6tpFkZoAVaFi7a8RDos29a4jv21VOztsZHa5HJYK4uL7Ijm1kkBdljQH4RLGCryF9eqlBvvuqIzcY3WjdvDjx/Hgi6UVKVnql68NvxZ55ddLXGMu7QZBvBspbxbR5nBjYHsXYKw3xXZHLWtirfUmBs8R05cXMVrexTvfJDGb1kLcArklCutg/D316DXrXQeLlcZkshj4rue0tsVC05Voxq5lCr4zNzHxBiGI8x27edUchj7TFdQ4429vGlzZmB5yRsPP2dyV8u3ILof01fFzk1r13tlMlCKem9+B55E1zZ3EUyLJHPERIpKka13Brqsv1LmcjGqWdpNawyKCWVTybfnptdhv5fvXZwTzvncfdyH7qB2BEtxLcMQx7nchPH9K6LNol5asZGBlQbVmPr8q1Rba1RmlZPQ8iwuEvpFcSRMe2wB5k1sQ4SC9iSWVdMO8Z1/mP7Vr5bOXtvjuGNihjnCgM7dyPqB5b/Pdc707k75S8F6kkvIllfzbfmQfp/lXRBK9mYZBDIACfI+hHzFKNJrF2ezcKrHbQyd0b6/MH6isW7nyOSyxlZWhWFiqpv8I/vv51pyx3V+jWcTIsjDbvvuF/L50Ari4lv5fHnt4/C0PD0dso/wDO9Y2Wv1t7iBY0B4/GxI8/pXQ3FvJjbXxZ5RLGg+NjoMP9a5CeC4yFy0zpxDeQ+Q+VAad5eQy2LTEAvrSn13XPqklwxbZZj5k0RQmQwhyQD+m61LO04KNigHslZAAa2YT2FVlhAq1GNCoBZHlT0KmioDV3S3QA0+6kBbpbod0t0AW6imEhQ+Fx5+nLyo90t0BjwYvZM+QYXF2f5d/dxD5Aev19Pzq8gMjkFgNd2PyHzobxpIYWaFA767AnQBrnsLDcz3s1zcO4fyO6A6YkMQFXSjsB5n/+1rWKnHMJYnKXmiGkU90H9H/7eh8vSqNsPdm5trx9fCP6Pr+f+X51cs7drqWOKMP4sziOMRgFid+gJAOvQbGz61DtbUlXvoWLG3vcp1BMii8vL29tHtlihhBkjQx9jEg12CgjiPMMdd6YWXu9llLKxWS8u3aJWIg4PGBy2BGTzBViPQHyOu1ei4ZjGl/OgM/2NbcIYGiluRbyv8CH3dwLq30Cz/dsy/CSPKvHep5sdZZm2u45pJbm65eI4yIvI9ABQQzASoe3HhKNgeprz4VO0nljotPk2SjkhmevH4OkyGRvbWKyxtteXM5jhMckfMzBmJ2yaO960Addux+VYvWdvZ4xbG/jvZJL28jMziS2kjaRzI+323YfhHbzJ7+RqOyvY7W8sZY1G1kAVAzIPInzQgj9CKt9VdUJk0w1le4pL8JDwPiXt0EjkLsPIudnjxOzs99b0ABe4yhKOVac7WK1KM4yzPw4lJL6R9OrdvPtWpdSvOhLMzevc1iJbLb4qQgOJ44ie77HID5a8qWOlW7sba4bbu6Akkk6I7Ht6dxWozEWQytrZIRJMok9EHxH9qtpLG0QMA1G43y9W/P/AErncpY2sN280hVAe/f1/SoftO5eB4rGNlUDs7ef6CgN4yxy3q26Mvja5OfRFHqf7D1p7hGVxLZnhIg0A3/MH/V9fr6flXAwSzR3AljciVTy5E1vXmdllsVEMbJK407DyA+n50BHmsxNmJY7UIY44z8Sk+bev7VNdXK2GOVfOZhxT5j61zaFlcFSQw9RVuZJ7p1d25HQH5UA9hbmRw9dDFH2Aqnj7fwkFaSjVQBwlEBqjA7U+qAdaehpGgNQGlugBp91IC3Sod0t0AW6W6DdPugHYBgQfKqcai0uDJ37j9N/Ore6CRQwoCKe64BFTTTSnig35n1J+g8zU5uF48Ze6Aa2R219RWdJE0MniIBy1ruPT5VUyF1LcQC3gVhNKeLH+kevegOyk61u/wDZOyxi460ureOf3oe8vI5PYhdHlyjYAjTRsmtnsd1wPUl7edS5mS7l8Y6CxqJ5zM6gDyMhALa35nZ1obOt1dixf2dal0nkjKAsxB7HXzB7VlWWcijjCTwktyZjIp8yTvyquNKEXmijuVSUlZsmlyEuMksmI8QpyIU9vMa8/wBTWn9p3N4sWseylnXTeINDTDz7dq5/NS+NepJwZY1UDuP3rbtc9ZtAkILrIWUfEuh5j1qw4NW5mvBbzD3eDXBgfv8AfbX/ANtZ+JhcYdEincEozADXmfr+dXJ8jaeFIDdQ91I/GPlXK43OtjoPDEXid9jbaAoCVbKO5KzFndmG9u2zV2TIW9ogRB4kv9Ceh+p9K52S9mYMgYpGWJ4r9T5VpYcx+FJy0Cp2Sfl86AKzgNxNPJJCqeIfID9xTyPHZB4pgSVG01/MP+1Nd5dIyUte7HzcjsPyrLRJZ5S7Elie5NADyaWUsFA36CtO2UjQI7UdvaKo3qraxAGoBYhGgKsCoYxU4oAxRigFEKAfVD5UVMaAvA0t0INLdSAt0t0O6W6ALdLdDulugC3S3Q7pboBnUNVGe1Dd9d6v7oWG6Awr03TWslv4pMbjXcbI+m6xbSyIu4ll0E5DZPlquulhDelU3tBvyoALuGKWOR9qwAJOjusSymtUiAlYBvXsa0r3GLKOa7D+R161mriyrd+4oC5D7nNFccnjCeJ8PI67aFZFxFDFKPDlDp9PStFcYn9NAcSobzOqAzZHV+PEHY9atQptda7Vb+z1Xvxo1t+J8qAqx2Clt+laUVsFA7U8aVaQVAAVNUXGpONPxoAVGqnWo9UQoCUU4oRT0AVMaW6agLYNPQA0+6kBUqGlUAfdLdNSqQPulum3S3QD7pbpt0t0AxG6Blo901ARFKgeAb8qtmgIoCmYqbw6tFajK1AIfDHyqNoh8qs8aYrQFcJqpFFGVpAUAgKLVIU4FANr6UtUVKgEKKhpwaAelSpjQFgGn3QA0iakB0t0HpS3QB7pUNMTqgDpboN0t0Ae6W6D0pboA6bdDum3QBUxpqbdAI0JFOaGgG1TU5pqAbVNTmmoBCioaVAFSod0+6AelTGlvtQBbpqbdNugP//Z";
const t = {
  bg: "#EAF0EE",
  surface: "#FFFFFF",
  surfaceAlt: "#F4F8F6",
  ink: "#122E2B",
  muted: "#5C6F6C",
  faint: "#8A9A97",
  line: "#D6E0DD",
  lineSoft: "#E6EDEB",
  brand: "#0E5C55",
  brandDeep: "#0A3F3A",
  accent: "#14B8A6",
  pos: "#1F9E76",
  neg: "#D2603A",
  gold: "#B9832E",
  econ: "#3E7CB1",
  fontD: "'Space Grotesk', system-ui, sans-serif",
  fontB: "'Inter', system-ui, sans-serif",
  fontM: "'IBM Plex Mono', ui-monospace, monospace",
};

let CURLANG = "pt-BR";
const VERSION = "1.0 (protótipo)";
const LANGS = [
  { id: "pt-BR", nome: "Português (Brasil)", ativo: true },
  { id: "en-GB", nome: "English (UK)", ativo: true },
  { id: "en-US", nome: "English (US)", ativo: true },
  { id: "de", nome: "Deutsch", ativo: true },
  { id: "pt-PT", nome: "Português (Portugal)", ativo: false },
  { id: "es", nome: "Español", ativo: false },
  { id: "ca", nome: "Castellano", ativo: false },
  { id: "fr", nome: "Français", ativo: false },
];

const ACTIVE_LANGS = new Set(LANGS.filter((l) => l.ativo).map((l) => l.id));
const LOCALES = { "pt-BR": "pt-BR", "pt-PT": "pt-PT", "en-GB": "en-GB", "en-US": "en-US", de: "de-DE" };
const locale = () => LOCALES[CURLANG] || (CURLANG && CURLANG.slice(0, 2) === "pt" ? "pt-BR" : "en-GB");
const US_MAP = {
  Labour: "Labor",
  labour: "labor",
  Harmonise: "Harmonize",
  harmonise: "harmonize",
  standardise: "standardize",
  standardises: "standardizes",
  standardised: "standardized",
  Fortnightly: "Biweekly",
  fortnightly: "biweekly",
  Fertilisation: "Fertilization",
  fibreglass: "fiberglass",
  Aquaria: "Aquariums",
  Litres: "Liters",
  Metres: "Meters",
  Tonnes: "Metric tons",
};

const US_RE = new RegExp("\\b(" + Object.keys(US_MAP).join("|") + ")\\b", "g");
const toUS = (s) => (typeof s === "string" && s ? s.replace(US_RE, (m) => US_MAP[m] || m) : s);
const DE = {
  "N/C": "n. b.",
  "N/C: não calculado (TIR negativa ou fora da faixa de cálculo).":
    "n. b.: nicht berechnet (IRR negativ oder außerhalb des Berechnungsbereichs).",
  "Ração calculada sobre": "Futter berechnet auf",
  "ganho de peso": "Gewichtszunahme",
  "biomassa final": "Endbiomasse",
  automático: "automatisch",
  informado: "eingegeben",
  "Nº de ciclos no ano": "Anzahl der Zyklen im Jahr",
  "Com essa duração cabem no ano, em cada unidade, no máximo":
    "Bei dieser Dauer passen je Einheit höchstens in das Jahr:",
  "Ciclos por ano (informado)": "Zyklen pro Jahr (eingegeben)",
  "Salários pagos": "Gezahlte Gehälter",
  "ano inteiro": "ganzes Jahr",
  "Nº de salários por ciclo": "Gehälter je Zyklus",
  "Custo anual dos fixos, sem encargos": "Jahreskosten der Festangestellten, ohne Lohnnebenkosten",
  "Ano inteiro = 13,33 salários (12 meses + 13º + 1/3 de férias). Por ciclo = nº de salários por ciclo × ciclos por ano.":
    "Ganzes Jahr = 13,33 Gehälter (12 Monate + 13. Gehalt + 1/3 Urlaubsgeld). Je Zyklus = Gehälter je Zyklus × Zyklen pro Jahr.",
  "Juros sobre o capital investido": "Zinsen auf das investierte Kapital",
  "+ Juros sobre o capital investido (opcional)": "+ Zinsen auf das investierte Kapital (optional)",
  "% a.a.": "% p. a.",
  "Os juros incidem sobre metade do valor das construções e dos equipamentos (capital médio) e sobre o valor integral de licenças e projetos.":
    "Die Zinsen fallen auf die Hälfte des Werts von Bauten und Ausrüstung (durchschnittliches Kapital) und auf den vollen Wert von Genehmigungen und Planung an.",
  "Financiar também os encargos sociais": "Auch die Lohnnebenkosten finanzieren",
  "Rampa de produção": "Produktionsanlauf",
  "Fontes: SELIC/SGS — Banco Central; prêmio de risco — EMBI+ Brasil (IPEAData); Tesouro Direto para rentabilidade de títulos. A data herda a data do câmbio (":
    "Quellen: SELIC/SGS — Zentralbank; Risikoprämie — EMBI+ Brasilien (IPEAData); Tesouro Direto für Anleiherenditen. Das Datum übernimmt das Wechselkursdatum (",
  "); a busca ao vivo entra no produto real. A TMA baliza o VPL/VPLa e é marcada no gráfico de TIR/TIRm.":
    "); die Live-Abfrage folgt im Produktivbetrieb. Die MAR dient als Maßstab für NPV/ANPV und ist im IRR/MIRR-Diagramm markiert.",
  "O ponto de nivelamento (base ": "Die Gewinnschwelle (Basis ",
  ") situa-se abaixo da produção estimada — Índice de Viabilidade da Produtividade positivo (+":
    ") liegt unter der geschätzten Produktion — positiver Produktivitäts-Wirtschaftlichkeitsindex (+",
  " kg/ciclo), sinal favorável.": " kg/Zyklus), ein günstiges Zeichen.",
  ") situa-se acima da produção estimada — Índice de Viabilidade da Produtividade negativo (":
    ") liegt über der geschätzten Produktion — negativer Produktivitäts-Wirtschaftlichkeitsindex (",
  " kg/ciclo): a produção não cobre o custo adotado como base do fluxo.":
    " kg/Zyklus): Die Produktion deckt die als Basis des Zahlungsstroms gewählten Kosten nicht.",
  "Pronaf — custeio agropecuário": "Pronaf — landwirtschaftliche Betriebsmittelfinanzierung",
  "Pronamp — custeio": "Pronamp — Betriebsmittelfinanzierung",
  "Custeio agropecuário — recursos controlados": "Landwirtschaftliche Betriebsmittel — gebundene Mittel",
  "Fundos constitucionais (FCO/FNO/FNE) — custeio": "Verfassungsfonds (FCO/FNO/FNE) — Betriebsmittel",
  "Capital de giro — recursos livres": "Betriebskapital — freie Mittel",
  "Outro / não especificado": "Sonstige / nicht spezifiziert",
  "Aquisição da área": "Grunderwerb",
  "Construção civil": "Bauwerke",
  Armazenagem: "Lagerung",
  "Infraestrutura elétrica": "Elektroinfrastruktur",
  "Infraestrutura hidráulica": "Wasserinfrastruktur",
  Equipamentos: "Ausrüstung",
  Administrativo: "Verwaltung",
  "Único povoamento": "Einmaliger Besatz",
  "Povoamento semanal": "Wöchentlicher Besatz",
  "Povoamento quinzenal": "Vierzehntägiger Besatz",
  "Povoamento mensal": "Monatlicher Besatz",
  "Povoamento bimestral": "Zweimonatlicher Besatz",
  "Povoamento trimestral": "Vierteljährlicher Besatz",
  "Povoamento semestral": "Halbjährlicher Besatz",
  "Povoamento anual": "Jährlicher Besatz",
  "caso-base calibrado": "kalibrierter Basisfall",
  "parâmetros de literatura": "Literaturparameter",
  "template — a calibrar": "Vorlage — zu kalibrieren",
  Ração: "Futter",
  Alevinos: "Setzlinge",
  "Mão de obra": "Arbeitskosten",
  "Outros diretos": "Sonstige direkte",
  "Insumos adicionais": "Zusätzliche Betriebsmittel",
  "Encargos sociais": "Lohnnebenkosten",
  "Encargos financeiros": "Finanzierungskosten",
  "Deprec. equipamentos": "Abschr. Ausrüstung",
  "Deprec. constr. civil": "Abschr. Bauwerke",
  "Remuneração do empregador": "Unternehmerlohn",
  Amortização: "Amortisation",
  "Custo de oportunidade da área": "Opportunitätskosten der Fläche",
  "Fator de conversão alimentar (FCA)": "Futterverwertungsrate (FCR)",
  "Mortalidade (%)": "Mortalität (%)",
  Densidade: "Besatzdichte",
  "Preço de venda (US$/kg)": "Verkaufspreis (US$/kg)",
  "Preço da ração primária (US$/kg)": "Preis des Hauptfutters (US$/kg)",
  "Nº de funcionários fixos": "Zahl der Festangestellten",
  VPL: "NPV",
  "VPL — Valor Presente Líquido": "NPV — Kapitalwert",
  VPLa: "ANPV",
  "VPLa — VPL anualizado": "ANPV — Annuisierter Kapitalwert",
  TIR: "IRR",
  "TIR — Taxa Interna de Retorno": "IRR — Interner Zinsfuß",
  TIRm: "MIRR",
  "TIRm — TIR modificada": "MIRR — Modifizierter interner Zinsfuß",
  RBC: "BCR",
  "RBC — Razão benefício-custo": "BCR — Nutzen-Kosten-Verhältnis",
  Payback: "Amortisationsdauer",
  "Payback descontado": "Diskontierte Amortisationsdauer",
  LO: "BG",
  "LO — Lucro operacional (RB − COT)": "BG — Betriebsgewinn (BE − GBK)",
  EBITDA: "EBITDA",
  anos: "Jahre",
  Produção: "Produktion",
  Receita: "Erlös",
  "COE — Custo Operacional Efetivo": "EBK — Effektive Betriebskosten",
  "COT — Custo Operacional Total": "GBK — Gesamte Betriebskosten",
  "CTP — Custo Total da Produção": "GPK — Gesamte Produktionskosten",
  Rentabilidade: "Rentabilität",
  "Indicadores financeiros": "Finanzkennzahlen",
  "Nivelamento e viabilidade": "Gewinnschwelle und Wirtschaftlichkeit",
  "Produção estimada / ciclo": "Geschätzte Produktion / Zyklus",
  "Produção estimada / ano": "Geschätzte Produktion / Jahr",
  "Receita bruta / ciclo": "Bruttoerlös / Zyklus",
  "Receita bruta / ano": "Bruttoerlös / Jahr",
  "COE / unidade produzida": "EBK / erzeugte Einheit",
  "COE / ciclo": "EBK / Zyklus",
  "COE / ano": "EBK / Jahr",
  "COT / unidade produzida": "GBK / erzeugte Einheit",
  "COT / ciclo": "GBK / Zyklus",
  "COT / ano": "GBK / Jahr",
  "CTP / unidade produzida": "GPK / erzeugte Einheit",
  "CTP / ciclo": "GPK / Zyklus",
  "CTP / ano": "GPK / Jahr",
  "Lucro operacional / unidade": "Betriebsgewinn / Einheit",
  "do preço": "des Preises",
  "Lucro operacional / ciclo": "Betriebsgewinn / Zyklus",
  "da RB": "des BE",
  "Margem bruta sobre o COE": "Bruttomarge auf die EBK",
  "Margem bruta sobre o COT": "Bruttomarge auf die GBK",
  "Margem bruta sobre o CTP": "Bruttomarge auf die GPK",
  "Índice de lucratividade (IL)": "Rentabilitätsindex (RI)",
  "margem ": "Marge ",
  "Taxa Interna de Retorno": "Interner Zinsfuß",
  "TIR modificada": "Modifizierter interner Zinsfuß",
  "VPL abaixo da TMA": "NPV unter der MAR",
  "VPLa abaixo da TMA": "ANPV unter der MAR",
  "VPL na TMA": "NPV bei der MAR",
  "VPLa na TMA": "ANPV bei der MAR",
  "VPL acima da TMA": "NPV über der MAR",
  "VPLa acima da TMA": "ANPV über der MAR",
  "Ponto de nivelamento (COE) / ciclo": "Gewinnschwelle (EBK) / Zyklus",
  "Ponto de nivelamento (COE) / ano": "Gewinnschwelle (EBK) / Jahr",
  "Ponto de nivelamento (COT) / ciclo": "Gewinnschwelle (GBK) / Zyklus",
  "Ponto de nivelamento (COT) / ano": "Gewinnschwelle (GBK) / Jahr",
  "Ponto de nivelamento (CTP) / ciclo": "Gewinnschwelle (GPK) / Zyklus",
  "Ponto de nivelamento (CTP) / ano": "Gewinnschwelle (GPK) / Jahr",
  "Índice de viab. da produtividade / ciclo": "Produktivitäts-Wirtschaftlichkeitsindex / Zyklus",
  "IVP relativo / ciclo": "Relativer PVI / Zyklus",
  "Índice de viab. da produtividade / ano": "Produktivitäts-Wirtschaftlichkeitsindex / Jahr",
  Sistema: "System",
  Zootécnico: "Zootechnik",
  Investimentos: "Investitionen",
  Custos: "Kosten",
  Resultados: "Ergebnisse",
  Comparar: "Vergleichen",
  "câmbio de referência (abr/2018)": "Referenzkurs (Apr. 2018)",
  "consultando o BCB…": "BCB wird abgefragt…",
  "Plataforma de avaliação da viabilidade econômico-financeira de projetos aquícolas":
    "Plattform zur Bewertung der wirtschaftlichen Tragfähigkeit von Aquakulturprojekten",
  "Restaurar base": "Zurücksetzen",
  "Data de conversão do dólar": "Datum des Dollarkurses",
  "Buscar (BCB)": "Abrufen (BCB)",
  "Notação de unidades": "Einheitenschreibweise",
  "Consulta bloqueada pelo navegador — informe a cotação manualmente na aba Sistema. No produto real a busca roda no servidor.":
    "Abfrage vom Browser blockiert — geben Sie den Kurs im Reiter System manuell ein. Im Produktivbetrieb läuft die Abfrage serverseitig.",
  "Fonte: ": "Quelle: ",
  "Emitir relatório": "Bericht erstellen",
  "Equipe técnica": "Fachteam",
  "suporte e feedback": "Support und Rückmeldung",
  "Privacidade (LGPD): esta plataforma segue os princípios de proteção de dados da Lei 13.709/2018. Os dados inseridos permanecem no seu navegador; nada é enviado a servidores nesta versão. Você pode limpar tudo em ‘Restaurar base’.":
    "Datenschutz (brasilianisches LGPD): Diese Plattform folgt den Datenschutzgrundsätzen des Gesetzes 13.709/2018. Die eingegebenen Daten bleiben in Ihrem Browser; in dieser Version wird nichts an Server gesendet. Mit ‚Zurücksetzen‘ können Sie alles löschen.",
  "Tradução deste idioma em andamento (exibindo PT-BR).":
    "Die Übersetzung dieser Sprache ist in Arbeit (Anzeige auf Englisch).",
  "Sistema de produção": "Produktionssystem",
  "Escolha o sistema a avaliar. Cada sistema define a base de estocagem e o conjunto típico de investimentos e custos.":
    "Wählen Sie das zu bewertende System. Jedes System legt die Besatzbasis sowie den typischen Satz an Investitionen und Kosten fest.",
  base: "Basis",
  "Classificação e dimensionamento": "Einordnung und Dimensionierung",
  "Tipo de produção": "Produktionsart",
  "Fase de cultivo": "Aufzuchtphase",
  "Número de": "Anzahl der",
  unidades: "Einheiten",
  "Área por unidade (ha)": "Fläche je Einheit (ha)",
  peixes: "Fische",
  "Volume/unidade (m³)": "Volumen/Einheit (m³)",
  "Base de estocagem total": "Gesamte Besatzbasis",
  "Parâmetros financeiros": "Finanzparameter",
  "Horizonte (anos)": "Zeithorizont (Jahre)",
  "Câmbio (R$/US$)": "Wechselkurs (R$/US$)",
  "Reinvest./anualização": "Reinvest./Annuisierung",
  FCA: "FCR",
  "Duração do ciclo": "Zykluslänge",
  " dias": " Tage",
  "Peso de abate": "Erntegewicht",
  Mortalidade: "Mortalität",
  "Premissas de produção": "Produktionsannahmen",
  "Espécie (referência zootécnica)": "Art (zootechnische Referenz)",
  "Escalonamento da produção": "Produktionsstaffelung",
  "Peso inicial (kg)": "Anfangsgewicht (kg)",
  "Peso final (kg)": "Endgewicht (kg)",
  "Duração do ciclo (dias)": "Zyklusdauer (Tage)",
  "Parâmetros dentro das faixas típicas de": "Parameter innerhalb der typischen Spannen für",
  "Fora da faixa típica de": "Außerhalb der typischen Spanne für",
  típico: "typisch",
  Referência: "Referenz",
  "Ciclos por ano no modo automático = 365 ÷ dias do ciclo (valor fracionado), inclusive no povoamento único. No modo informado, o analista define quantos ciclos cabem no ano, por exemplo quando o inverno limita o cultivo. Produção, receita, ração, alevinos e insumos adicionais acompanham os ciclos; outros custos e depreciação são anuais; a mão de obra segue a opção escolhida na aba Custos. A relação crescimento × tempo (TGC/SGR) refina esse cálculo no próximo pacote.":
    "Zyklen pro Jahr im automatischen Modus = 365 ÷ Zyklustage (auch gebrochen), einschließlich beim einmaligen Besatz. Im Eingabemodus legt der Analyst fest, wie viele Zyklen in das Jahr passen, etwa wenn der Winter die Haltung begrenzt. Produktion, Erlös, Futter, Setzlinge und zusätzliche Betriebsmittel folgen den Zyklen; sonstige Kosten und Abschreibung sind jährlich; die Arbeitskosten folgen der Auswahl im Reiter Kosten. Der Zusammenhang Wachstum × Zeit (TGC/SGR) verfeinert diese Berechnung im nächsten Paket.",
  "Resultados derivados": "Abgeleitete Ergebnisse",
  "Ciclos por ano (calculado)": "Zyklen pro Jahr (berechnet)",
  "Nº inicial de peixes": "Anfangsbestand (Fische)",
  Sobrevivência: "Überlebensrate",
  "Nº final de peixes": "Endbestand (Fische)",
  "Produção anual": "Jahresproduktion",
  "Ração consumida": "Futterverbrauch",
  ano: "Jahr",
  Produtividade: "Produktivität",
  "Programa alimentar (rações do ciclo)": "Fütterungsprogramm (Futter des Zyklus)",
  "(médio)": "(Durchschnitt)",
  Preço: "Preis",
  Unidade: "Einheit",
  "Uso no ciclo": "Anteil im Zyklus",
  Fareladas: "Mehlfutter",
  Granuladas: "Pelletfutter",
  "por kg": "je kg",
  "Adicionar ração": "Futter hinzufügen",
  "Preço médio ponderado": "Gewichteter Durchschnittspreis",
  "custo de ração": "Futterkosten",
  "Escolha a moeda e a unidade em que o preço foi cotado (kg, saca ou outra embalagem); a plataforma converte tudo para preço por kg. Trocar a moeda ou a unidade não altera o número digitado, só a forma de interpretá-lo. Em ‘Unidade’ e ‘Outra unidade’, informe quantos kg ela tem. ‘Uso no ciclo’ é a participação de cada ração no consumo total (ponderação). O custo total decorre do FCA e da produção. Muitas produções usam mais de uma ração ao longo do ciclo; adicione quantas forem necessárias.":
    "Wählen Sie die Währung und die Einheit, in der der Preis angegeben wurde (kg, Sack oder andere Verpackung); die Plattform rechnet alles in den Preis je kg um. Ein Wechsel der Währung oder der Einheit ändert nicht die eingegebene Zahl, sondern nur ihre Auslegung. Bei ‚Einheit‘ und ‚Andere Einheit‘ geben Sie an, wie viele kg sie enthält. ‚Anteil im Zyklus‘ ist der Anteil jedes Futters am Gesamtverbrauch (Gewichtung). Die Gesamtkosten ergeben sich aus FCR und Produktion. Viele Betriebe setzen im Zyklus mehr als ein Futter ein; fügen Sie beliebig viele hinzu.",
  "Investimento inicial": "Anfangsinvestition",
  Item: "Position",
  "un.": "Einh.",
  Valor: "Wert",
  Vida: "Nutzungsdauer",
  "Deprec.": "Abschr.",
  "multiplicar pelo nº de unidades": "mit der Zahl der Einheiten multiplizieren",
  "Pró-labore do analista": "Unternehmerlohn des Analysten",
  "Adicionar em:": "Hinzufügen zu:",
  "Novo item": "Neue Position",
  "Incluir pró-labore do analista": "Unternehmerlohn des Analysten einbeziehen",
  Total: "Gesamt",
  "deprec. equip.": "Abschr. Ausrüstung",
  "deprec. civil": "Abschr. Bauwerke",
  "Valor total = quantidade × valor unitário. Digite o valor unitário em R$ ou em US$: o outro é calculado pela cotação, e o digitado fica fixo quando a cotação muda. Depreciação = valor total ÷ vida útil (vida útil 0 = não deprecia). Marcar ‘× unid.’ multiplica também pelo número de unidades de produção (a quantidade passa a valer por unidade). Gradiente na coluna %: verde = menor participação, vermelho = maior.":
    "Gesamtwert = Menge × Einzelwert. Geben Sie den Einzelwert in R$ oder US$ ein: Der andere wird über den Wechselkurs berechnet, und der eingegebene bleibt bei einer Kursänderung unverändert. Abschreibung = Gesamtwert ÷ Nutzungsdauer (Nutzungsdauer 0 = keine Abschreibung). ‚× Einh.‘ multipliziert zusätzlich mit der Zahl der Produktionseinheiten (die Menge gilt dann je Einheit). %-Verlauf: grün = kleinster Anteil, rot = größter.",
  "quantidade necessária do item": "benötigte Menge des Postens",
  "valor de uma unidade do item": "Wert einer Einheit des Postens",
  "Qtd.": "Menge",
  "× unid.": "× Einh.",
  "Valor unitário": "Einzelwert",
  "Valor total": "Gesamtwert",
  "Financiamento (crédito rural)": "Finanzierung (Agrarkredit)",
  "sem financiamento": "ohne Finanzierung",
  "Incluir financiamento do investimento": "Investitionsfinanzierung einbeziehen",
  "% financiado do investimento": "% der Investition finanziert",
  "Taxa de juros (a.a.)": "Zinssatz (p. a.)",
  "Carência (anos)": "Tilgungsfreie Zeit (Jahre)",
  "Prazo de amortização (anos)": "Tilgungsdauer (Jahre)",
  "Sistema de amortização": "Tilgungsverfahren",
  "amortização constante": "konstante Tilgung",
  "parcela constante": "konstante Rate (Annuität)",
  "Valor financiado": "Kreditbetrag",
  "Capital próprio (ano 0)": "Eigenkapital (Jahr 0)",
  "VPL do capital próprio": "NPV des Eigenkapitals",
  "TIR do capital próprio": "IRR des Eigenkapitals",
  "DSCR (mín. · médio)": "DSCR (min. · Durchschnitt)",
  "Durante a carência paga-se só juros. DSCR = fluxo do projeto ÷ serviço da dívida; bancos costumam exigir DSCR ≥ 1,2–1,3.":
    "Während der tilgungsfreien Zeit werden nur Zinsen gezahlt. DSCR = Projekt-Zahlungsstrom ÷ Kapitaldienst; Banken verlangen üblicherweise einen DSCR ≥ 1,2–1,3.",
  Insumos: "Betriebsmittel",
  "Preço do alevino": "Setzlingspreis",
  "Preço médio da ração": "Durchschnittlicher Futterpreis",
  "edite no Zootécnico": "im Reiter Zootechnik bearbeiten",
  "Custo de alevinos": "Setzlingskosten",
  "Custo de ração": "Futterkosten",
  Insumo: "Betriebsmittel",
  "Novo insumo": "Neues Betriebsmittel",
  "Adicionar insumo": "Betriebsmittel hinzufügen",
  "nome · unidade · custo no ciclo": "Name · Einheit · Kosten je Zyklus",
  "Total de insumos adicionais por ciclo": "Summe zusätzlicher Betriebsmittel je Zyklus",
  "Total por ano": "Summe pro Jahr",
  ciclos: "Zyklen",
  "Contrato fixo": "Festanstellung",
  "Encargos sociais (CLT)": "Lohnnebenkosten (CLT)",
  Temporário: "Saisonkräfte",
  "Outros custos operacionais": "Sonstige Betriebskosten",
  "Novo custo": "Neue Kostenposition",
  "Adicionar custo": "Kostenposition hinzufügen",
  "% sobre o COE": "% der EBK",
  "Regime de posse da área/instalação": "Besitzverhältnis der Fläche/Anlage",
  Regime: "Besitzform",
  Própria: "Eigentum",
  Alugada: "Gemietet",
  Arrendada: "Gepachtet",
  "Aluguel/arrendamento": "Miete/Pacht",
  "Área própria: entra como custo de oportunidade no CTP. Alugada/arrendada: entra como custo operacional (COE).":
    "Eigene Fläche: geht als Opportunitätskosten in die GPK ein. Gemietet/gepachtet: geht als Betriebskosten (EBK) ein.",
  "Estrutura de custos (COE → COT → CTP)": "Kostenstruktur (EBK → GBK → GPK)",
  "Custo Operacional Efetivo — desembolsos do ciclo produtivo":
    "Effektive Betriebskosten — Auszahlungen des Produktionszyklus",
  "+ Encargos sociais (CLT)": "+ Lohnnebenkosten (CLT)",
  "+ Encargos financeiros (custeio)": "+ Finanzierungskosten (Betriebsmittel)",
  "+ Depreciação dos equipamentos": "+ Abschreibung der Ausrüstung",
  "Custo Operacional Total": "Gesamte Betriebskosten",
  "+ Depreciação da construção civil": "+ Abschreibung der Bauwerke",
  "+ Remuneração do empregador (opcional)": "+ Unternehmerlohn (optional)",
  "+ Amortização do investimento (opcional)": "+ Amortisation der Investition (optional)",
  "+ Custo de oportunidade da área": "+ Opportunitätskosten der Fläche",
  "aluguel/arrendamento (já no COE)": "Miete/Pacht (bereits in den EBK)",
  "Custo Total da Produção": "Gesamte Produktionskosten",
  "Base do fluxo de caixa": "Basis des Zahlungsstroms",
  "Custo Operacional Total (padrão)": "Gesamte Betriebskosten (Standard)",
  "Base de cálculo por ciclo produtivo. O fluxo de caixa anual usa (Receita − base selecionada) × ":
    "Berechnungsbasis je Produktionszyklus. Der jährliche Zahlungsstrom verwendet (Erlös − gewählte Basis) × ",
  " ciclos/ano. O caso-base do viveiro abre com o CTP, como no estudo de referência; os demais sistemas abrem com o COT. A base escolhida também define o ponto de nivelamento de referência do IVP.":
    " Zyklen/Jahr. Der Teich-Basisfall öffnet wie in der Referenzstudie mit der GPK; die übrigen Systeme öffnen mit der GBK. Die gewählte Basis legt zugleich die Referenz-Gewinnschwelle des PVI fest.",
  "Financiamento do custeio (capital de giro)": "Betriebsmittelfinanzierung (Umlaufkapital)",
  " por ciclo": " je Zyklus",
  "O projeto necessita de financiamento para o custeio da produção":
    "Das Projekt benötigt eine Finanzierung der laufenden Produktionskosten",
  "Programa / linha de crédito": "Programm / Kreditlinie",
  "Forma de informar o encargo": "Art der Angabe des Zinsaufwands",
  "Taxa efetiva por ciclo (direta)": "Effektivsatz je Zyklus (direkt)",
  "Taxa anual + carência (calculada)": "Jahressatz + tilgungsfreie Zeit (berechnet)",
  "% do custeio financiado": "% der finanzierten Betriebsmittel",
  "Taxa efetiva sobre o custeio (por ciclo)": "Effektivsatz auf die Betriebsmittel (je Zyklus)",
  "Carência após a colheita (dias)": "Tilgungsfreie Zeit nach der Ernte (Tage)",
  "Prazo de pagamento (meses)": "Rückzahlungsfrist (Monate)",
  "Custeio financiado (por ciclo)": "Finanzierte Betriebsmittel (je Zyklus)",
  "Exposição (ciclo + carência)": "Laufzeit (Zyklus + tilgungsfreie Zeit)",
  " ano": " Jahr",
  "Taxa efetiva sobre o custeio": "Effektivsatz auf die Betriebsmittel",
  "Encargos financeiros (por ciclo)": "Finanzierungskosten (je Zyklus)",
  "Encargos financeiros (por ano)": "Finanzierungskosten (je Jahr)",
  "O encargo é rateado por item na proporção do custeio financiado (valor do item × % financiado × taxa efetiva) e compõe o COT. As taxas variam por programa, safra e enquadramento: informe a taxa vigente (fonte: Manual de Crédito Rural — MCR/Bacen).":
    "Der Zinsaufwand wird je Position anteilig zum finanzierten Betriebsmittelbedarf umgelegt (Positionswert × % finanziert × Effektivsatz) und geht in die GBK ein. Die Sätze variieren je nach Programm, Erntejahr und Einstufung: Geben Sie den geltenden Satz an (Quelle: Handbuch für Agrarkredite — MCR/Bacen).",
  "Custeio bancado com recursos próprios: não há encargos financeiros, e a coluna correspondente é omitida do relatório.":
    "Betriebsmittel aus Eigenmitteln finanziert: Es fallen keine Finanzierungskosten an, und die entsprechende Spalte entfällt im Bericht.",
  "Preço de venda": "Verkaufspreis",
  "Preço do produto": "Produktpreis",
  "Receita bruta anual": "Jährlicher Bruttoerlös",
  "Variação para sensibilidade (±%)": "Schwankungsbreite für die Sensitivität (±%)",
  "Amplitude de variação, para cima e para baixo, aplicada nos cenários de sensibilidade do relatório (TIR e TIRm).":
    "Schwankungsbreite nach oben und unten, angewendet in den Sensitivitätsszenarien des Berichts (IRR und MIRR).",
  "Preço de comercialização (±%)": "Verkaufspreis (±%)",
  "Preço da ração (±%)": "Futterpreis (±%)",
  "Rampa de produção (primeiros anos)": "Produktionsanlauf (erste Jahre)",
  ativa: "aktiv",
  desativada: "deaktiviert",
  "Aplicar rampa (produção parcial nos primeiros anos)": "Anlauf anwenden (Teilproduktion in den ersten Jahren)",
  Ano: "Jahr",
  "Fração da produção plena em cada ano inicial; anos além da lista assumem 100%. Escala receita e custos variáveis; os custos fixos permanecem integrais.":
    "Anteil der vollen Produktion in jedem Anfangsjahr; Jahre über die Liste hinaus werden mit 100 % angesetzt. Skaliert Erlös und variable Kosten; die Fixkosten bleiben vollständig.",
  "Preço da ração": "Futterpreis",
  "Painel de resultados": "Ergebnisübersicht",
  "✓ Projeto viável na TMA": "✓ Projekt bei der MAR tragfähig",
  "△ Atenção: abaixo da TMA": "△ Achtung: unter der MAR",
  "Resultado líquido / ano": "Nettoergebnis / Jahr",
  Indicadores: "Kennzahlen",
  selecionados: "ausgewählt",
  "Fechar seleção": "Auswahl schließen",
  "Selecionar indicadores": "Kennzahlen auswählen",
  "Marcar todos": "Alle auswählen",
  Limpar: "Leeren",
  "Nenhum indicador selecionado. Use ‘Selecionar indicadores’.":
    "Keine Kennzahl ausgewählt. Nutzen Sie ‚Kennzahlen auswählen‘.",
  "Taxa Mínima de Atratividade (TMA)": "Mindestrendite (MAR)",
  "Fonte da taxa oficial": "Quelle des Leitzinses",
  "Taxa oficial": "Leitzins",
  "Prêmio de risco (EMBI+)": "Risikoprämie (EMBI+)",
  "Variação ± da faixa": "Bandbreite ±",
  "TMA = taxa oficial + prêmio de risco": "MAR = Leitzins + Risikoprämie",
  "VPL e VPLa em torno da TMA": "NPV und ANPV um die MAR",
  "Taxa de desconto": "Kalkulationszinssatz",
  "TMA − Δ": "MAR − Δ",
  TMA: "MAR",
  "TMA + Δ": "MAR + Δ",
  "A TMA é o valor central; Δ é a variação escolhida na aba Sistema. Taxa menor ⇒ VPL maior.":
    "Die MAR ist der zentrale Wert; Δ ist die im Reiter System gewählte Schwankung. Niedrigerer Satz ⇒ höherer NPV.",
  "TIR e TIRm × TMA": "IRR und MIRR × MAR",
  "Verde: taxa acima da TMA (projeto atrativo). Vermelho: abaixo.":
    "Grün: Satz über der MAR (attraktives Projekt). Rot: darunter.",
  "Fluxo de caixa e saldo acumulado": "Zahlungsstrom und kumulierter Saldo",
  "Fluxo do ano": "Jahresfluss",
  Acumulado: "Kumuliert",
  "Ano ": "Jahr ",
  "Composição do custo (COE)": "Kostenzusammensetzung (EBK)",
  "Composição do custo (COT)": "Kostenzusammensetzung (GBK)",
  "Composição do custo (CTP)": "Kostenzusammensetzung (GPK)",
  "Análise de risco": "Risikoanalyse",
  "valor base": "Basiswert",
  "Cada variável é movida sozinha, para cima e para baixo, dentro da amplitude definida abaixo — as demais permanecem no valor base. A barra mostra o intervalo em que o indicador fica, e a lista é ordenada da variável mais influente para a menos influente. A simulação sorteia todas as variáveis ao mesmo tempo (distribuição triangular).":
    "Jede Variable wird einzeln nach oben und unten innerhalb der unten festgelegten Bandbreite bewegt — die übrigen bleiben auf dem Basiswert. Der Balken zeigt das Intervall, in dem die Kennzahl liegt, und die Liste ist von der einflussreichsten zur am wenigsten einflussreichen Variablen geordnet. Die Simulation zieht alle Variablen gleichzeitig (Dreiecksverteilung).",
  "Amplitude de variação (definida pelo analista)": "Schwankungsbreite (vom Analysten festgelegt)",
  "Preço de venda (±%)": "Verkaufspreis (±%)",
  "FCA (±%)": "FCR (±%)",
  "Mortalidade (± pontos %)": "Mortalität (± Prozentpunkte)",
  "Sensibilidade por variável — impacto no ": "Sensitivität je Variable — Wirkung auf ",
  "Linha dourada = valor base": "Goldene Linie = Basiswert",
  "Quanto mais larga a barra, mais o indicador depende daquela variável.":
    "Je breiter der Balken, desto stärker hängt die Kennzahl von dieser Variablen ab.",
  "Simulação de Monte Carlo (800 cenários)": "Monte-Carlo-Simulation (800 Szenarien)",
  "Rodar simulação": "Simulation starten",
  "Clique em “Rodar simulação” para estimar a probabilidade de o indicador atingir o limiar de referência.":
    "Klicken Sie auf „Simulation starten“, um die Wahrscheinlichkeit zu schätzen, dass die Kennzahl den Referenzschwellenwert erreicht.",
  médio: "Mittelwert",
  cenários: "Szenarien",
  "Sensibilidade por níveis": "Sensitivität nach Stufen",
  níveis: "Stufen",
  "Recalcula o indicador escolhido para cada nível da variável, mantendo o restante do projeto constante. Edite os níveis à direita.":
    "Berechnet die gewählte Kennzahl für jede Stufe der Variablen neu, während der Rest des Projekts konstant bleibt. Bearbeiten Sie die Stufen rechts.",
  "Nível: ": "Stufe: ",
  "limiar ": "Schwelle ",
  "Base bibliográfica": "Literaturbasis",
  referências: "Quellen",
  "Referências que embasam os parâmetros e servem de base para novas análises. Constarão no relatório emitido pela plataforma.":
    "Quellen, die die Parameter stützen und als Grundlage für neue Analysen dienen. Sie erscheinen im Bericht der Plattform.",
  "Autor(es)": "Autor(en)",
  Título: "Titel",
  Fonte: "Quelle",
  "Adicionar referência": "Quelle hinzufügen",
  "Relatório de Viabilidade": "Wirtschaftlichkeitsbericht",
  Relatório: "Bericht",
  "Nome do analista": "Name des Analysten",
  "Na caixa de impressão, escolha “Salvar como PDF” (destino).":
    "Wählen Sie im Druckdialog „Als PDF speichern“ (Ziel).",
  Referências: "Quellenverzeichnis",
  "Baixar PDF": "PDF herunterladen",
  Fechar: "Schließen",
  "Base bibliográfica (aparece na seção 7 do relatório)": "Literaturbasis (erscheint in Abschnitt 7 des Berichts)",
  Autor: "Autor",
  "Relatório de Avaliação de Viabilidade Econômico-Financeira":
    "Bericht zur wirtschaftlich-finanziellen Tragfähigkeitsbewertung",
  Analista: "Analyst",
  "Data da elaboração": "Erstellungsdatum",
  Plataforma: "Plattform",
  "Identificação do projeto": "Projektangaben",
  "Base de estocagem": "Besatzbasis",
  "Horizonte de análise": "Analysehorizont",
  "Câmbio de referência": "Referenzwechselkurs",
  "Premissas zootécnicas": "Zootechnische Annahmen",
  Escalonamento: "Staffelung",
  dias: "Tage",
  "Ciclos por ano": "Zyklen pro Jahr",
  "Peso inicial → final": "Anfangs- → Endgewicht",
  Investimento: "Investition",
  "Custos de produção": "Produktionskosten",
  Componente: "Komponente",
  "Valor/ano": "Wert/Jahr",
  "Custo Operacional Efetivo": "Effektive Betriebskosten",
  "O projeto apresenta VPL de ": "Das Projekt weist einen NPV von ",
  " e TIR de ": " und einen IRR von ",
  ", para um horizonte de ": " auf, bei einem Zeithorizont von ",
  " anos e TMA de ": " Jahren und einer MAR von ",
  "O payback ocorre em ": "Die Amortisation erfolgt nach ",
  " anos": " Jahren",
  ". O resultado líquido anual é ": ". Das jährliche Nettoergebnis beträgt ",
  ", com margens brutas de ": ", mit Bruttomargen von ",
  "sobre o COE, ": "auf die EBK, ",
  "sobre o COT e ": "auf die GBK und ",
  "sobre o CTP": "auf die GPK",
  ". O ponto de nivelamento na base adotada no fluxo de caixa (":
    ". Die Gewinnschwelle auf der im Zahlungsstrom verwendeten Basis (",
  ") é de ": ") liegt bei ",
  "Leitura de viabilidade: ": "Bewertung der Tragfähigkeit: ",
  "nos parâmetros informados, o projeto é economicamente viável — o VPL é positivo e a TIR supera a TMA.":
    "unter den angegebenen Annahmen ist das Projekt wirtschaftlich tragfähig — der NPV ist positiv und der IRR übertrifft die MAR.",
  "nos parâmetros informados, o projeto não alcança a viabilidade na TMA adotada — o VPL é negativo e/ou a TIR fica abaixo da TMA.":
    "unter den angegebenen Annahmen erreicht das Projekt bei der gewählten MAR keine Tragfähigkeit — der NPV ist negativ und/oder der IRR liegt unter der MAR.",
  Financeiro: "Finanziell",
  Econômico: "Wirtschaftlich",
  "Receita bruta": "Bruttoerlös",
  "Resultado (RB−CTP)": "Ergebnis (BE−GPK)",
  "Margem bruta s/ COE": "Bruttomarge auf EBK",
  "Margem bruta s/ COT": "Bruttomarge auf GBK",
  "Margem bruta s/ CTP": "Bruttomarge auf GPK",
  "Índice de lucrat.": "Rentabilitätsindex",
  "PN/ano s/ COE": "GS/Jahr auf EBK",
  "PN/ano s/ COT": "GS/Jahr auf GBK",
  "PN/ano s/ CTP": "GS/Jahr auf GPK",
  "Indicadores selecionados": "Ausgewählte Kennzahlen",
  "Interpretação do Índice de Viabilidade da Produtividade (IVP): ":
    "Auslegung des Produktivitäts-Wirtschaftlichkeitsindex (PVI): ",
  "no índice absoluto (PE − PN), valores positivos indicam o ponto de nivelamento abaixo da produção estimada — a produção cobre o custo total com folga (favorável); valores negativos indicam o ponto de nivelamento acima da produção estimada — a produção é insuficiente para cobrir o custo total. No índice relativo (PN/PE), valores abaixo de 1 são favoráveis.":
    "im absoluten Index (GP − GS) bedeuten positive Werte, dass die Gewinnschwelle unter der geschätzten Produktion liegt — die Produktion deckt die Gesamtkosten mit Spielraum (günstig); negative Werte bedeuten, dass die Gewinnschwelle über der geschätzten Produktion liegt — die Produktion reicht nicht aus, um die Gesamtkosten zu decken. Im relativen Index (GS/GP) sind Werte unter 1 günstig.",
  "Metodologia e validação": "Methodik und Validierung",
  "Os indicadores seguem o fluxo de caixa descontado (VPL, VPLa, TIR, TIRm, RBC e payback) e os índices econômicos de rentabilidade (margem bruta, índice de lucratividade, ponto de nivelamento e índice de viabilidade da produtividade). A margem bruta é medida sobre o custo — MB = (RB − custo) ÷ custo × 100 — e é apresentada nos três níveis (COE, COT e CTP), assim como o ponto de nivelamento (PN = custo ÷ preço). O índice de lucratividade é medido sobre a receita: IL = LO ÷ RB × 100, com LO = RB − COT. A base de cálculo do COE, COT e CTP é o ciclo produtivo; o fluxo de caixa anual multiplica o custo do ciclo pelo número de ciclos por ano, tomando como base o custo selecionado pelo analista (COT ou CTP). O caso-base do viveiro escavado foi aferido com Castilho-Barros et al. (2020), no cenário de 3 ha e peixes de 700 g: com um ciclo por ano, sem rampa de produção e com o fluxo de caixa sobre o CTP, a plataforma reproduz a receita bruta, o CTP, o resultado, a TIR, a TIRm, o VPL e o payback publicados com diferença inferior a 0,1%. Essa aferição não se estende aos demais sistemas nem a análises com premissas diferentes. As demais referências da base bibliográfica embasam parâmetros e servem de balizadores para a interpretação dos resultados pelo analista.":
    "Die Kennzahlen folgen der diskontierten Zahlungsstromrechnung (NPV, ANPV, IRR, MIRR, BCR und Amortisationsdauer) sowie den wirtschaftlichen Rentabilitätsindizes (Bruttomarge, Rentabilitätsindex, Gewinnschwelle und Produktivitäts-Wirtschaftlichkeitsindex). Die Bruttomarge wird auf die Kosten bezogen — BM = (BE − Kosten) ÷ Kosten × 100 — und auf allen drei Ebenen ausgewiesen (EBK, GBK und GPK), ebenso die Gewinnschwelle (GS = Kosten ÷ Preis). Der Rentabilitätsindex wird auf den Erlös bezogen: RI = BG ÷ BE × 100, mit BG = BE − GBK. Berechnungsbasis von EBK, GBK und GPK ist der Produktionszyklus; der jährliche Zahlungsstrom multipliziert die Kosten des Zyklus mit der Zahl der Zyklen pro Jahr und legt dabei die vom Analysten gewählten Kosten zugrunde (GBK oder GPK). Der Teich-Basisfall wurde mit Castilho-Barros et al. (2020) abgeglichen, im Szenario mit 3 ha und Fischen von 700 g: Mit einem Zyklus pro Jahr, ohne Produktionsanlauf und mit dem Zahlungsstrom auf Basis der GPK gibt die Plattform Bruttoerlös, GPK, Ergebnis, IRR, MIRR, NPV und Amortisationsdauer mit einer Abweichung von unter 0,1 % wieder. Dieser Abgleich gilt weder für die übrigen Systeme noch für Analysen mit anderen Annahmen. Die übrigen Quellen der Literaturbasis stützen die Parameter und dienen dem Analysten als Orientierung bei der Auslegung der Ergebnisse.",
  "Nenhuma referência cadastrada.": "Keine Quelle erfasst.",
  "Documento gerado pela plataforma AquaValis v": "Dokument erstellt mit der Plattform AquaValis v",
  "valores em": "Werte in",
  template: "Vorlage",
  "Escala e estrutura": "Größe und Struktur",
  "Investimento total": "Gesamtinvestition",
  "Custo operacional total (COT/ano)": "Gesamte Betriebskosten (GBK/Jahr)",
  "Receita bruta (RB/ano)": "Bruttoerlös (BE/Jahr)",
  "Eficiência — independe da escala": "Effizienz — größenunabhängig",
  "Custo médio": "Durchschnittskosten",
  "Comparação de sistemas de produção": "Vergleich der Produktionssysteme",
  "tilápia · casos-base": "Tilapia · Basisfälle",
  "Compara os casos-base de viveiro escavado, tanque-rede e bioflocos para o mesmo produto (tilápia). Para ser justa, usa a mesma TMA, horizonte, câmbio, rampa de produção e base do fluxo de caixa (COT) e, opcionalmente, o mesmo preço de venda. Por isso, os valores do viveiro aqui diferem dos exibidos na aba Resultados. Ciclos por ano e mão de obra seguem cada caso-base: o viveiro paga salários só durante o ciclo; os demais, o ano inteiro.":
    "Vergleicht die Basisfälle Erdteich, Netzgehege und Biofloc für dasselbe Produkt (Tilapia). Für einen fairen Vergleich gelten derselbe Kalkulationszins, Zeithorizont, Wechselkurs, Produktionsanlauf und dieselbe Basis des Zahlungsstroms (GBK) sowie wahlweise derselbe Verkaufspreis. Daher weichen die Teichwerte hier von denen im Reiter Ergebnisse ab. Zyklen pro Jahr und Arbeitskosten folgen dem jeweiligen Basisfall: Der Teich zahlt Gehälter nur während des Zyklus, die übrigen Systeme das ganze Jahr.",
  "Harmonizar o preço de venda entre os sistemas": "Verkaufspreis über die Systeme angleichen",
  "Preço de comparação": "Vergleichspreis",
  "Cada sistema usa o preço do seu próprio caso-base.": "Jedes System verwendet den Preis seines eigenen Basisfalls.",
  "★ indicadores independentes de escala — os mais confiáveis para comparar sistemas. Produção, investimento e VPL absolutos refletem a escala de cada caso-base, não apenas a eficiência do sistema. O bioflocos está em parâmetros de literatura (ainda não calibrado contra um estudo econômico de engorda) e é intensivo em energia e capital, o que eleva o custo por quilo.":
    "★ größenunabhängige Kennzahlen — die verlässlichsten für den Systemvergleich. Absolute Produktion, Investition und NPV spiegeln die Größe des jeweiligen Basisfalls wider, nicht nur die Effizienz des Systems. Biofloc beruht auf Literaturparametern (noch nicht gegen eine ökonomische Mast-Studie kalibriert) und ist energie- und kapitalintensiv, was die Kosten je Kilogramm erhöht.",
  "Indicadores de rentabilidade (%)": "Rentabilitätskennzahlen (%)",
  "Saca de": "Sack zu",
  "Outra unidade": "Andere Einheit",
  "moeda do preço digitado": "Währung des eingegebenen Preises",
  "peso de uma unidade, em kg": "Gewicht einer Einheit in kg",
  "informe o peso; até lá, conta como 1 kg": "Gewicht angeben; bis dahin gilt 1 kg",
  Unidades: "Stück",
  Conjunto: "Satz",
  Litros: "Liter",
  Toneladas: "Tonnen",
  Metros: "Meter",
  Horas: "Stunden",
  Serviço: "Dienstleistung",
  "qual?": "welche?",
  "por semana": "pro Woche",
  "por mês": "pro Monat",
  "por ano": "pro Jahr",
  "por ciclo": "pro Zyklus",
  "outro período": "anderer Zeitraum",
  Quantidade: "Menge",
  "Unit value": "Einzelwert",
  "Total value": "Gesamtwert",
  "Vida útil": "Nutzungsdauer",
  Depreciação: "Abschreibung",
  Depreciation: "Abschreibung",
  "valor digitado": "eingegebener Wert",
  "calculado pela cotação": "aus dem Wechselkurs berechnet",
  "Pagamento/mês": "Lohn/Monat",
  "Nº de funcionários temporários": "Anzahl Aushilfskräfte",
  "Valor da diária": "Tagessatz",
  "Total de diárias": "Tagewerke insgesamt",
  "As diárias são contadas": "Tagewerke werden gezählt",
  "Quantas vezes por ano esse período se repete": "Wie oft im Jahr sich dieser Zeitraum wiederholt",
  "Custo anual dos temporários": "Jahreskosten der Aushilfskräfte",
  "Nº de temporários × valor da diária × total de diárias de cada um × repetições no ano (semana = 52, mês = 12, ciclo = ciclos por ano).":
    "Aushilfskräfte × Tagessatz × Tagewerke je Person × Wiederholungen im Jahr (Woche = 52, Monat = 12, Zyklus = Zyklen pro Jahr).",
  Artigos: "Fachartikel",
  "Artigos para comparar com a sua avaliação": "Fachartikel zum Vergleich mit Ihrer Bewertung",
  "mesmo sistema": "gleiches System",
  "mesma espécie": "gleiche Art",
  "mesmo tipo de produção": "gleiche Produktionsart",
  "vale para qualquer sistema": "gilt für jedes System",
  "ver Monte Carlo em Resultados": "siehe Monte Carlo unter Ergebnisse",
  Risco: "Risiko",
  "Ração no COT": "Futter an den GBK",
  IL: "RI",
  de: "von",
  "Mais próximos desta avaliação": "Am nächsten an dieser Bewertung",
  "Todos os artigos": "Alle Artikel",
  "Periódicos nacionais e internacionais": "Brasilianische und internationale Zeitschriften",
  "Só periódicos nacionais": "Nur brasilianische Zeitschriften",
  "Só periódicos internacionais": "Nur internationale Zeitschriften",
  "Buscar por espécie, autor, periódico…": "Nach Art, Autor, Zeitschrift suchen…",
  "Nenhum artigo com esses filtros.": "Keine Artikel mit diesen Filtern.",
  "✓ No relatório": "✓ Im Bericht",
  "+ Citar no relatório": "+ Im Bericht zitieren",
  "periódico nacional": "brasilianische Zeitschrift",
  "periódico internacional": "internationale Zeitschrift",
  "Seu resultado: ": "Ihr Ergebnis: ",
  "Sugestões ordenadas pela proximidade com a avaliação atual (tipo de produção, espécie e sistema). Compare de preferência taxas e índices, como TIR, payback, FCA e margens: valores em dinheiro são de outros anos, cotações e escalas. Confira também se o artigo mede a margem sobre o custo ou sobre a receita.":
    "Vorschläge, sortiert nach Nähe zur aktuellen Bewertung (Produktionsart, Art und System). Vergleichen Sie vorzugsweise Raten und Kennzahlen wie IRR, Amortisation, FCR und Margen: Geldwerte stammen aus anderen Jahren, Wechselkursen und Größen. Prüfen Sie auch, ob der Artikel die Marge auf Kosten oder auf Erlös bezieht.",
};

const DE_X = { "anos|yrs": "J.", "anos|yr": "J.", "Duração do ciclo|Cycle duration": "Zyklusdauer", "un.|ea.": "St." };
const tr = (pt, en) => {
  const L = CURLANG || "pt-BR";
  if (L.slice(0, 2) === "pt") return pt;
  if (L === "de") {
    const x = DE_X[pt + "|" + en];
    if (x != null) return x;
    const d = DE[pt];
    return d != null ? d : en;
  }
  return L === "en-US" ? toUS(en) : en;
};

const LBL_EN = {
  Escritório: "Office",
  Galpão: "Shed",
  "Instalações elétricas": "Electrical system",
  "Rede de despesca (25 mm, 30 m)": "Harvest net (25 mm, 30 m)",
  "Aeradores (2 hp)": "Aerators (2 hp)",
  "Tubo de PVC 100 mm": "PVC pipe 100 mm",
  "Tubo de PVC 150 mm": "PVC pipe 150 mm",
  "Joelho de PVC 100 mm": "PVC elbow 100 mm",
  "Balança de despesca (50 kg)": "Harvest scale (50 kg)",
  "Balança de precisão (10 kg)": "Precision scale (10 kg)",
  "Balança de despesca (150 kg)": "Harvest scale (150 kg)",
  "Rede de biometria": "Sampling net",
  pHmetro: "pH meter",
  Telefone: "Telephone",
  "Fertilização química": "Chemical fertilisation",
  "Calcário agrícola": "Agricultural limestone",
  COT: "TOC",
  CTP: "TPC",
  "PTAX (venda) — Banco Central do Brasil · API Olinda": "PTAX (ask) — Central Bank of Brazil · Olinda API",
  "Dólar comercial (venda) · série SGS 1 — Banco Central do Brasil":
    "Commercial dollar (ask) · SGS series 1 — Central Bank of Brazil",
  "SELIC (BCB)": "SELIC (BCB)",
  "Séries Temporais (SGS/BCB)": "Time series (SGS/BCB)",
  "Tesouro Direto": "Tesouro Direto (Treasury Direct)",
  "Piscicultura de água doce": "Freshwater fish farming",
  "Piscicultura marinha": "Marine fish farming",
  Carcinicultura: "Shrimp farming",
  Mitilicultura: "Mussel farming",
  Pectinicultura: "Scallop farming",
  Ostreicultura: "Oyster farming",
  Algicultura: "Seaweed farming",
  "Produção ornamental": "Ornamental production",
  Reprodução: "Broodstock",
  Larvicultura: "Larviculture",
  Alevinagem: "Fingerling / nursery",
  Recria: "Juvenile rearing",
  Engorda: "Grow-out",
  engorda: "grow-out",
  "Viveiro escavado": "Earthen pond",
  "Tanque-rede": "Net cage",
  "Bioflocos (BFT)": "Biofloc (BFT)",
  Aquaponia: "Aquaponics",
  "Tanque elevado": "Raised tank",
  "Caixa d'água": "Water tank",
  Aquário: "Aquarium",
  "Tilápia-do-nilo": "Nile tilapia",
  Tambaqui: "Tambaqui",
  Pacu: "Pacu",
  "Tambacu (híbrido)": "Tambacu (hybrid)",
  Pirarucu: "Pirarucu (arapaima)",
  Matrinxã: "Matrinxã",
  Pintado: "Pintado (spotted sorubim)",
  Cachara: "Cachara (barred sorubim)",
  Dourado: "Dourado (golden dorado)",
  Lambari: "Lambari (tetra)",
  Bijupirá: "Cobia",
  "Camarão-branco-nativo": "Southern white shrimp",
  "Camarão-da-malásia": "Giant river prawn",
  Mexilhão: "Brown mussel",
  Vieira: "Lion's paw scallop",
  Viveiros: "Ponds",
  "Tanques-rede": "Net cages",
  "Tanques de bioflocos": "Biofloc tanks",
  "Conjuntos de cultivo": "Culture units",
  "Tanques elevados": "Raised tanks",
  "Caixas d'água": "Water tanks",
  Aquários: "Aquaria",
  "Aquisição da área": "Land acquisition",
  "Terraplenagem e construção dos viveiros": "Earthworks and pond construction",
  "Aeradores e bombas": "Aerators and pumps",
  "Equipamentos de despesca e apoio": "Harvesting and support equipment",
  "Licenciamento ambiental": "Environmental licensing",
  "Projeto e regularização (3%)": "Design and permitting (3%)",
  "Tanque-rede com rede": "Net cage with netting",
  "Flutuadores e ancoragem (poitas)": "Floats and mooring",
  "Barco com motor": "Boat with engine",
  "Tanques circulares revestidos": "Lined circular tanks",
  "Sistema de aeração intensa (sopradores e difusores)": "Intensive aeration system (blowers and diffusers)",
  "Bombeamento, backup de energia e monitoramento": "Pumping, power backup and monitoring",
  "Equipamentos de apoio": "Support equipment",
  "Tanques de cultivo": "Culture tanks",
  "Bancadas hidropônicas (NFT)": "Hydroponic benches (NFT)",
  "Bombas e filtração": "Pumps and filtration",
  "Tanques elevados (fibra)": "Raised tanks (fibreglass)",
  "Estrutura de suporte": "Support structure",
  "Sistema hidráulico e aeração": "Plumbing and aeration system",
  "Caixas d'água adaptadas": "Adapted water tanks",
  "Sistema de aeração": "Aeration system",
  "Sistema hidráulico": "Plumbing system",
  "Aquários e tanques de vidro": "Aquaria and glass tanks",
  "Filtração e aeração": "Filtration and aeration",
  "Iluminação e climatização": "Lighting and climate control",
  "Energia (bombeamento/aeração)": "Energy (pumping/aeration)",
  "Fertilização e calagem": "Fertilisation and liming",
  Manutenção: "Maintenance",
  Sanidade: "Health management",
  Administrativo: "Administrative",
  "Combustível (barco)": "Fuel (boat)",
  "Manutenção de redes": "Net maintenance",
  "Sanidade e administrativo": "Health and administration",
  "Energia (aeração contínua)": "Energy (continuous aeration)",
  "Fonte de carbono (melaço)": "Carbon source (molasses)",
  "Energia elétrica": "Electricity",
  "Farelada 55% PB (larvas)": "Mash 55% CP (larvae)",
  "Farelada 45% PB": "Mash 45% CP",
  "Farelada 40% PB": "Mash 40% CP",
  "Farelada 36% PB": "Mash 36% CP",
  "Farelada 32% PB": "Mash 32% CP",
  "Granulada 1 mm": "Pellet 1 mm",
  "Granulada 2 mm": "Pellet 2 mm",
  "Granulada 3 mm": "Pellet 3 mm",
  "Granulada 4 mm": "Pellet 4 mm",
  "Granulada 5 mm": "Pellet 5 mm",
  "Granulada 6 mm": "Pellet 6 mm",
  "Granulada 7 mm": "Pellet 7 mm",
  "Granulada 8 mm": "Pellet 8 mm",
  "Granulada 10 mm": "Pellet 10 mm",
  "Granulada 12 mm": "Pellet 12 mm",
};

const LBL_DE = {
  Escritório: "Büro",
  Galpão: "Lagerhalle",
  "Instalações elétricas": "Elektroinstallation",
  "Rede de despesca (25 mm, 30 m)": "Abfischnetz (25 mm, 30 m)",
  "Aeradores (2 hp)": "Belüfter (2 PS)",
  "Tubo de PVC 100 mm": "PVC-Rohr 100 mm",
  "Tubo de PVC 150 mm": "PVC-Rohr 150 mm",
  "Joelho de PVC 100 mm": "PVC-Bogen 100 mm",
  "Balança de despesca (50 kg)": "Erntewaage (50 kg)",
  "Balança de precisão (10 kg)": "Präzisionswaage (10 kg)",
  "Balança de despesca (150 kg)": "Erntewaage (150 kg)",
  "Rede de biometria": "Probenetz",
  pHmetro: "pH-Messgerät",
  Telefone: "Telefon",
  "Fertilização química": "Mineraldüngung",
  "Calcário agrícola": "Landwirtschaftlicher Kalk",
  COT: "GBK",
  CTP: "GPK",
  "PTAX (venda) — Banco Central do Brasil · API Olinda": "PTAX (Verkauf) — Zentralbank von Brasilien · Olinda-API",
  "Dólar comercial (venda) · série SGS 1 — Banco Central do Brasil":
    "Handelsdollar (Verkauf) · SGS-Reihe 1 — Zentralbank von Brasilien",
  "SELIC (BCB)": "SELIC (BCB)",
  "Séries Temporais (SGS/BCB)": "Zeitreihen (SGS/BCB)",
  "Tesouro Direto": "Tesouro Direto (Staatsanleihen)",
  "Piscicultura de água doce": "Süßwasser-Fischzucht",
  "Piscicultura marinha": "Meeresfischzucht",
  Carcinicultura: "Garnelenzucht",
  Mitilicultura: "Miesmuschelzucht",
  Pectinicultura: "Kammmuschelzucht",
  Ostreicultura: "Austernzucht",
  Algicultura: "Algenzucht",
  "Produção ornamental": "Zierfischproduktion",
  Reprodução: "Elterntierhaltung",
  Larvicultura: "Larvenaufzucht",
  Alevinagem: "Setzlingsaufzucht",
  Recria: "Jungfischaufzucht",
  Engorda: "Mast",
  engorda: "Mast",
  "Viveiro escavado": "Erdteich",
  "Tanque-rede": "Netzgehege",
  "Bioflocos (BFT)": "Biofloc (BFT)",
  Aquaponia: "Aquaponik",
  "Tanque elevado": "Hochbecken",
  "Caixa d'água": "Wassertank",
  Aquário: "Aquarium",
  "Tilápia-do-nilo": "Nil-Tilapia",
  Tambaqui: "Tambaqui",
  Pacu: "Pacu",
  "Tambacu (híbrido)": "Tambacu (Hybrid)",
  Pirarucu: "Pirarucu (Arapaima)",
  Matrinxã: "Matrinxã",
  Pintado: "Pintado (Gefleckter Antennenwels)",
  Cachara: "Cachara (Gebänderter Antennenwels)",
  Dourado: "Dourado (Goldsalmler)",
  Lambari: "Lambari (Salmler)",
  Bijupirá: "Cobia",
  "Camarão-branco-nativo": "Südliche Weiße Garnele",
  "Camarão-da-malásia": "Rosenberg-Garnele",
  Mexilhão: "Braune Miesmuschel",
  Vieira: "Löwenpranken-Kammmuschel",
  Viveiros: "Teiche",
  "Tanques-rede": "Netzgehege",
  "Tanques de bioflocos": "Biofloc-Becken",
  "Conjuntos de cultivo": "Kultureinheiten",
  "Tanques elevados": "Hochbecken",
  "Caixas d'água": "Wassertanks",
  Aquários: "Aquarien",
  "Aquisição da área": "Grunderwerb",
  "Terraplenagem e construção dos viveiros": "Erdarbeiten und Teichbau",
  "Aeradores e bombas": "Belüfter und Pumpen",
  "Equipamentos de despesca e apoio": "Ernte- und Hilfsausrüstung",
  "Licenciamento ambiental": "Umweltgenehmigung",
  "Projeto e regularização (3%)": "Planung und Genehmigung (3 %)",
  "Tanque-rede com rede": "Netzgehege mit Netz",
  "Flutuadores e ancoragem (poitas)": "Schwimmkörper und Verankerung",
  "Barco com motor": "Boot mit Motor",
  "Tanques circulares revestidos": "Ausgekleidete Rundbecken",
  "Sistema de aeração intensa (sopradores e difusores)": "Intensivbelüftung (Gebläse und Diffusoren)",
  "Bombeamento, backup de energia e monitoramento": "Pumpen, Notstrom und Überwachung",
  "Equipamentos de apoio": "Hilfsausrüstung",
  "Tanques de cultivo": "Kulturbecken",
  "Bancadas hidropônicas (NFT)": "Hydroponik-Rinnen (NFT)",
  "Bombas e filtração": "Pumpen und Filtration",
  "Tanques elevados (fibra)": "Hochbecken (GFK)",
  "Estrutura de suporte": "Tragkonstruktion",
  "Sistema hidráulico e aeração": "Wasser- und Belüftungssystem",
  "Caixas d'água adaptadas": "Umgebaute Wassertanks",
  "Sistema de aeração": "Belüftungssystem",
  "Sistema hidráulico": "Wassersystem",
  "Aquários e tanques de vidro": "Aquarien und Glasbecken",
  "Filtração e aeração": "Filtration und Belüftung",
  "Iluminação e climatização": "Beleuchtung und Klimatisierung",
  "Energia (bombeamento/aeração)": "Energie (Pumpen/Belüftung)",
  "Fertilização e calagem": "Düngung und Kalkung",
  Manutenção: "Instandhaltung",
  Sanidade: "Tiergesundheit",
  Administrativo: "Verwaltung",
  "Combustível (barco)": "Kraftstoff (Boot)",
  "Manutenção de redes": "Netzinstandhaltung",
  "Sanidade e administrativo": "Tiergesundheit und Verwaltung",
  "Energia (aeração contínua)": "Energie (Dauerbelüftung)",
  "Fonte de carbono (melaço)": "Kohlenstoffquelle (Melasse)",
  "Energia elétrica": "Strom",
  "Farelada 55% PB (larvas)": "Mehlfutter 55 % RP (Larven)",
  "Farelada 45% PB": "Mehlfutter 45 % RP",
  "Farelada 40% PB": "Mehlfutter 40 % RP",
  "Farelada 36% PB": "Mehlfutter 36 % RP",
  "Farelada 32% PB": "Mehlfutter 32 % RP",
  "Granulada 1 mm": "Pellet 1 mm",
  "Granulada 2 mm": "Pellet 2 mm",
  "Granulada 3 mm": "Pellet 3 mm",
  "Granulada 4 mm": "Pellet 4 mm",
  "Granulada 5 mm": "Pellet 5 mm",
  "Granulada 6 mm": "Pellet 6 mm",
  "Granulada 7 mm": "Pellet 7 mm",
  "Granulada 8 mm": "Pellet 8 mm",
  "Granulada 10 mm": "Pellet 10 mm",
  "Granulada 12 mm": "Pellet 12 mm",
};

const trL = (pt) => {
  const L = CURLANG || "pt-BR";
  if (L.slice(0, 2) === "pt") return pt;
  if (L === "de") return LBL_DE[pt] || LBL_EN[pt] || pt;
  const e = LBL_EN[pt] || pt;
  return L === "en-US" ? toUS(e) : e;
};

const F_TOK = {
  en: {
    COE: "EOC",
    COT: "TOC",
    CTP: "TPC",
    TMA: "MAR",
    RB: "GR",
    LO: "OP",
    PE: "EP",
    PN: "BE",
    ciclo: "cycle",
    ano: "year",
    preço: "price",
  },
  de: {
    COE: "EBK",
    COT: "GBK",
    CTP: "GPK",
    TMA: "MAR",
    RB: "BE",
    LO: "BG",
    PE: "GP",
    PN: "GS",
    ciclo: "Zyklus",
    ano: "Jahr",
    preço: "Preis",
  },
};

const F_RE = /COE|COT|CTP|TMA|RB|LO|PE|PN|ciclo|preço|ano/g;
const trF = (f) => {
  const L = CURLANG || "pt-BR";
  if (!f || L.slice(0, 2) === "pt") return f;
  const map = F_TOK[L === "de" ? "de" : "en"];
  return String(f).replace(F_RE, (tk) => map[tk] || tk);
};

const negExp = (u) =>
  u
    .replace("²", "⁻²")
    .replace("³", "⁻³")
    .replace(/^([^²³]+)$/, "$1⁻¹");
const unit = (num, den, notacao) => (notacao === "exp" ? `${num}·${negExp(den)}` : `${num}/${den}`);
const npv = (r, c) => c.reduce((a, cf, k) => a + cf / Math.pow(1 + r, k), 0);

function irr(c) {
  let lo = -0.9,
    hi = 5,
    flo = npv(lo, c);
  if (flo * npv(hi, c) > 0) return null;
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2,
      fm = npv(m, c);
    if (Math.abs(fm) < 1e-6) return m;
    if (flo * fm < 0) hi = m;
    else {
      lo = m;
      flo = fm;
    }
  }
  return (lo + hi) / 2;
}

function mirr(c, rr) {
  const n = c.length - 1;
  let pv = 0,
    fv = 0;
  c.forEach((cf, k) => (cf < 0 ? (pv += cf) : (fv += cf * Math.pow(1 + rr, n - k))));
  return pv === 0 || fv === 0 ? null : Math.pow(fv / -pv, 1 / n) - 1;
}

function payback(c) {
  let cum = 0;
  for (let k = 0; k < c.length; k++) {
    const p = cum;
    cum += c[k];
    if (cum >= 0 && k > 0) return k - 1 + -p / c[k];
  }
  return null;
}

const crf = (r, n) => (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

function debtSchedule(loan, taxa, carencia, prazo, sistema, N) {
  const ds = [];
  let saldo = loan;
  const pmtPrice =
    taxa > 0 && prazo > 0
      ? (loan * (taxa * Math.pow(1 + taxa, prazo))) / (Math.pow(1 + taxa, prazo) - 1)
      : loan / Math.max(1, prazo);
  for (let y = 1; y <= N; y++) {
    let juros = 0,
      amort = 0;
    if (loan > 0 && saldo > 1e-3) {
      juros = saldo * taxa;
      if (y > carencia) {
        amort = sistema === "price" ? pmtPrice - juros : loan / prazo;
        if (amort > saldo) amort = saldo;
        if (amort < 0) amort = 0;
      }
    }
    saldo = Math.max(0, saldo - amort);
    ds.push({ ano: y, juros, amort, servico: juros + amort, saldo });
  }
  return ds;
}

const nBR = (v, d = 0) =>
  v == null || isNaN(v) ? "—" : v.toLocaleString(locale(), { minimumFractionDigits: d, maximumFractionDigits: d });
const money = (vUSD, cur, cx, d = 0) => (cur === "BRL" ? "R$ " : "US$ ") + nBR(cur === "BRL" ? vUSD * cx : vUSD, d);
const csym = (cur) => (cur === "BRL" ? "R$" : "US$");
// Valores em dinheiro ficam guardados na moeda em que foram digitados (obj.moedas[campo]; sem registro = US$).
// Assim, um preço informado em R$ não muda quando a cotação é atualizada. O motor sempre calcula em US$.
const moedaDe = (o, k) => (o && o.moedas && o.moedas[k]) || "USD";
const emUSD = (o, k, cx) => {
  const v = (o && +o[k]) || 0;
  return moedaDe(o, k) === "BRL" ? (cx > 0 ? v / cx : 0) : v;
};
// Frações longas (como R$ 0,12 ÷ 3,50) aparecem arredondadas: 4 casas até 10 e 2 casas acima disso.
// O cálculo continua com o valor exato.
const curto = (v) => (typeof v === "number" && +v.toFixed(6) !== v ? +v.toFixed(Math.abs(v) < 10 ? 4 : 2) : v);
const naMoeda = (o, k, cur, cx) =>
  moedaDe(o, k) === cur ? curto(o[k]) : curto(emUSD(o, k, cx) * (cur === "BRL" ? cx : 1));
const cent = (v) => Math.round(+(v * 100).toFixed(6)) / 100;
const gravar = (o, k, v, cur) => {
  o[k] = v;
  o.moedas = { ...(o.moedas || {}), [k]: cur };
};
const pct = (v, d = 1) => (v == null ? "—" : nBR(v * 100, d) + "%");
// TIR negativa ou inexistente aparece como N/C (não calculado), como em Castilho-Barros et al. (2020).
// O motor continua guardando o valor calculado.
const tirExibivel = (v) => v != null && !isNaN(v) && v >= 0;
const pctTIR = (v, d = 1) => (tirExibivel(v) ? pct(v, d) : tr("N/C", "N/C"));
const notaNC = () =>
  tr(
    "N/C: não calculado (TIR negativa ou fora da faixa de cálculo).",
    "N/C: not calculated (IRR negative or outside the calculation range).",
  );
async function fetchDolarBCB(iso) {
  const [Y, M, D] = iso.split("-");
  try {
    const url = `https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoDolarDia(dataCotacao=@dataCotacao)?@dataCotacao='${M}-${D}-${Y}'&$top=1&$format=json`;
    const r = await fetch(url);
    if (r.ok) {
      const j = await r.json();
      const v = j.value && j.value[0];
      if (v && v.cotacaoVenda)
        return { valor: +v.cotacaoVenda, fonte: "PTAX (venda) — Banco Central do Brasil · API Olinda" };
    }
  } catch (e) {}
  try {
    const url = `https://api.bcb.gov.br/dados/serie/bcdata.sgs.1/dados?formato=json&dataInicial=${D}/${M}/${Y}&dataFinal=${D}/${M}/${Y}`;
    const r = await fetch(url);
    if (r.ok) {
      const j = await r.json();
      if (j && j[0] && j[0].valor)
        return {
          valor: parseFloat(j[0].valor),
          fonte: "Dólar comercial (venda) · série SGS 1 — Banco Central do Brasil",
        };
    }
  } catch (e) {}
  return null;
}

const PARAMS = {
  horizonte: 10,
  taxaReinv: 0.1,
  taxaEncargo: 0.06,
  cambio: 3.5,
  tmaFonte: "selic",
  tmaOficial: 0.075,
  tmaPremio: 0.025,
  tmaVariacao: 0.02,
  fluxoBase: "cot",
  varRacao: 0.1,
  varPreco: 0.1,
  varFca: 0.1,
  varMort: 5,
  rampaAtiva: true,
  rampa: [0.6, 0.85, 1],
};

const FIN_CFG = { ativo: false, pctFin: 0.7, taxaJuros: 0.105, carencia: 1, prazo: 8, sistema: "sac" };
const PROG_CUSTEIO = [
  { id: "pronaf", nome: () => tr("Pronaf — custeio agropecuário", "Pronaf — agricultural working capital") },
  { id: "pronamp", nome: () => tr("Pronamp — custeio", "Pronamp — working capital") },
  {
    id: "controlados",
    nome: () => tr("Custeio agropecuário — recursos controlados", "Working capital — controlled funds"),
  },
  {
    id: "fundos",
    nome: () => tr("Fundos constitucionais (FCO/FNO/FNE) — custeio", "Constitutional funds (FCO/FNO/FNE)"),
  },
  { id: "livres", nome: () => tr("Capital de giro — recursos livres", "Working capital — free funds") },
  { id: "outro", nome: () => tr("Outro / não especificado", "Other / unspecified") },
];

const CUSTEIO_CFG = {
  ativo: true,
  programa: "controlados",
  modo: "efetiva",
  pctFin: 1,
  taxaEfetiva: 0.06,
  taxaAA: 0.12,
  carenciaDias: 0,
  prazoMeses: 12,
};

const ESPECIES_FW = [
  {
    id: "tilapia",
    nome: "Tilápia-do-nilo",
    sp: "Oreochromis niloticus",
    fca: [1.4, 1.7],
    ciclo: [150, 240],
    peso: [0.5, 1],
    mort: [5, 20],
    ref: "Geletu & Zhao (2023)",
    doi: "10.1007/s10750-022-04989-4",
  },
  {
    id: "tambaqui",
    nome: "Tambaqui",
    sp: "Colossoma macropomum",
    fca: [1.5, 2],
    ciclo: [300, 420],
    peso: [1.5, 3],
    mort: [10, 30],
    ref: "Hilsdorf et al. (2022)",
    doi: "10.1111/raq.12638",
  },
  {
    id: "pacu",
    nome: "Pacu",
    sp: "Piaractus mesopotamicus",
    fca: [1.8, 2.5],
    ciclo: [360, 540],
    peso: [1, 2],
    mort: [10, 30],
    ref: "Valladão et al. (2018)",
    doi: "10.1111/raq.12164",
  },
  {
    id: "tambacu",
    nome: "Tambacu (híbrido)",
    sp: "C. macropomum × P. mesopotamicus",
    fca: [1.6, 1.9],
    ciclo: [300, 420],
    peso: [1, 2],
    mort: [10, 25],
    ref: "Valladão et al. (2018)",
    doi: "10.1111/raq.12164",
  },
  {
    id: "pirarucu",
    nome: "Pirarucu",
    sp: "Arapaima gigas",
    fca: [1.2, 2],
    ciclo: [300, 420],
    peso: [8, 12],
    mort: [10, 30],
    ref: "Núñez et al. (2011)",
    doi: "10.1111/j.1365-2109.2011.02886.x",
  },
  {
    id: "matrinxa",
    nome: "Matrinxã",
    sp: "Brycon amazonicus",
    fca: [1.6, 2],
    ciclo: [240, 360],
    peso: [0.5, 1],
    mort: [15, 40],
    ref: "Valladão et al. (2018)",
    doi: "10.1111/raq.12164",
  },
  {
    id: "pintado",
    nome: "Pintado",
    sp: "Pseudoplatystoma corruscans",
    fca: [1.5, 2],
    ciclo: [360, 540],
    peso: [2, 5],
    mort: [15, 35],
    ref: "Valladão et al. (2018)",
    doi: "10.1111/raq.12164",
  },
  {
    id: "cachara",
    nome: "Cachara",
    sp: "Pseudoplatystoma reticulatum",
    fca: [1.5, 2],
    ciclo: [360, 540],
    peso: [2, 4],
    mort: [15, 35],
    ref: "Valladão et al. (2018)",
    doi: "10.1111/raq.12164",
  },
  {
    id: "dourado",
    nome: "Dourado",
    sp: "Salminus brasiliensis",
    fca: [1.5, 2.2],
    ciclo: [300, 420],
    peso: [0.8, 1],
    mort: [15, 40],
    ref: "Salminus BFT (2024)",
    doi: "10.1007/s10499-024-01644-8",
  },
  {
    id: "lambari",
    nome: "Lambari",
    sp: "Astyanax lacustris",
    fca: [1.5, 2],
    ciclo: [60, 120],
    peso: [0.01, 0.025],
    mort: [15, 35],
    ref: "Valladão et al. (2018)",
    doi: "10.1111/raq.12164",
  },
];

const ESPECIES_MAR = [
  {
    id: "bijupira",
    nome: "Bijupirá",
    sp: "Rachycentron canadum",
    fca: [1.5, 2.5],
    ciclo: [270, 365],
    peso: [3, 6],
    mort: [15, 35],
    ref: "Cobia — Pesq. agropec. bras. (2019)",
    doi: "10.1590/S1678-3921.pab2019.v54.00696",
  }, // PENDENTES (um DOI por vez): robalo-flecha (Centropomus undecimalis); garoupa-verdadeira (Epinephelus marginatus).
];

const ESPECIES_CRU = [
  {
    id: "schmitti",
    nome: "Camarão-branco-nativo",
    sp: "Litopenaeus schmitti",
    fca: [1.5, 2.5],
    ciclo: [120, 180],
    peso: [8e-3, 0.012],
    mort: [10, 30],
    ref: "Castilho-Barros et al. (2014)",
    doi: "10.1007/s10499-014-9792-4",
  },
  {
    id: "macrobrachium",
    nome: "Camarão-da-malásia",
    sp: "Macrobrachium rosenbergii",
    fca: [2, 3],
    ciclo: [120, 240],
    peso: [0.03, 0.06],
    mort: [20, 40],
    ref: "Marques & Moraes-Valenti (2012)",
    doi: "10.1111/j.1365-2109.2011.03032.x",
  }, // PENDENTE: camarão-branco-do-pacífico (Litopenaeus vannamei) — confirmar autoria+DOI da referência zootécnica antes de inserir.
];

const ESPECIES_MOL = [
  {
    id: "mexilhao",
    nome: "Mexilhão",
    sp: "Perna perna",
    fca: null,
    filtrador: true,
    ciclo: [180, 300],
    peso: [0.01, 0.018],
    mort: [20, 40],
    ref: "Silva et al. (2022)",
    doi: "10.1016/j.aquaculture.2022.738031",
  },
  {
    id: "vieira",
    nome: "Vieira",
    sp: "Nodipecten nodosus",
    fca: null,
    filtrador: true,
    ciclo: [270, 540],
    peso: [0.08, 0.15],
    mort: [30, 50],
    ref: "Silva et al. (2022)",
    doi: "10.1016/j.aquaculture.2022.738031",
  }, // PENDENTE: ostra (Crassostrea gasar / C. gigas) — DOI a verificar.
];

const REGIME_AREA = { tipo: "propria", aluguel: 0, custoOport: 0 };
const CTP_CFG = {
  remEmpregadorInc: false,
  remEmpregador: 0,
  amortizacaoInc: false,
  jurosCapitalInc: false,
  jurosCapitalTaxa: 0.075,
};
const TMA_FONTES = [
  ["selic", "SELIC (BCB)"],
  ["sgs", "Séries Temporais (SGS/BCB)"],
  ["tesouro", "Tesouro Direto"],
];

const TIPOS = [
  "Piscicultura de água doce",
  "Piscicultura marinha",
  "Carcinicultura",
  "Mitilicultura",
  "Pectinicultura",
  "Ostreicultura",
  "Algicultura",
  "Produção ornamental",
];

const FASES = ["Reprodução", "Larvicultura", "Alevinagem", "Recria", "Engorda"];
const RACOES_CAT = {
  farelada: ["Farelada 55% PB (larvas)", "Farelada 45% PB", "Farelada 40% PB", "Farelada 36% PB", "Farelada 32% PB"],
  granulada: [
    "Granulada 1 mm",
    "Granulada 2 mm",
    "Granulada 3 mm",
    "Granulada 4 mm",
    "Granulada 5 mm",
    "Granulada 6 mm",
    "Granulada 7 mm",
    "Granulada 8 mm",
    "Granulada 10 mm",
    "Granulada 12 mm",
  ],
};

// Unidade em que o preço da ração é informado. kg = null: o peso é digitado pelo analista (campo kgUn).
const EMBALAGENS = [
  { id: "kg", kg: 1, label: () => tr("por kg", "per kg") },
  { id: "unidade", kg: null, label: () => tr("Unidade", "Unit") },
  ...[5, 10, 15, 20, 25, 30].map((n) => ({
    id: "saca" + n,
    kg: n,
    label: () => tr("Saca de", "Sack of") + " " + n + " kg",
  })),
  { id: "outra", kg: null, label: () => tr("Outra unidade", "Other unit") },
];
const embalagem = (r) => EMBALAGENS.find((e) => e.id === r.unidade) || EMBALAGENS[0];
const semPeso = (r) => embalagem(r).kg == null && !(+r.kgUn > 0);
const kgEmbalagem = (r) => embalagem(r).kg || (+r.kgUn > 0 ? +r.kgUn : 1);
const precoRacaoKg = (r, cx) => emUSD(r, "preco", cx) / kgEmbalagem(r);
const precoRacaoMedio = (racoes, fallback, cx) => {
  if (!racoes || !racoes.length) return fallback || 0;
  const somaShare = racoes.reduce((a, r) => a + (r.share || 0), 0);
  if (somaShare <= 0) return fallback || 0;
  return racoes.reduce((a, r) => a + (r.share || 0) * precoRacaoKg(r, cx), 0) / somaShare;
};

const CATEGORIAS = [
  ["terra", () => tr("Aquisição da área", "Land acquisition")],
  ["civil", () => tr("Construção civil", "Civil construction")],
  ["armaz", () => tr("Armazenagem", "Storage")],
  ["eletr", () => tr("Infraestrutura elétrica", "Electrical infrastructure")],
  ["hidr", () => tr("Infraestrutura hidráulica", "Hydraulic infrastructure")],
  ["equip", () => tr("Equipamentos", "Equipment")],
  ["admin", () => tr("Administrativo", "Administrative")],
];

const CLS_CIVIL = ["civil", "armaz"];
const CLS_EQUIP = ["equip", "eletr", "hidr"];
// Valor total do item = quantidade × valor unitário (× nº de unidades de produção, se "× unid." estiver marcado).
// Itens sem o campo "qtd" valem quantidade 1.
const invQtd = (i) => (i.qtd == null || i.qtd === "" || isNaN(i.qtd) ? 1 : +i.qtd);
const invTotal = (i, nUn, cx) => invQtd(i) * emUSD(i, "v", cx) * (i.porUnidade ? nUn || 1 : 1);
const invQtdFmt = (q) => nBR(q, Number.isInteger(q) ? 0 : 2);
const UNIDADES_ITEM = [
  { id: "un", label: () => tr("Unidades", "Units") },
  { id: "conjunto", label: () => tr("Conjunto", "Set") },
  { id: "kit", label: () => "Kit" },
  { id: "litros", label: () => tr("Litros", "Litres") },
  { id: "kg", label: () => "kg" },
  { id: "t", label: () => tr("Toneladas", "Tonnes") },
  { id: "m", label: () => tr("Metros", "Metres") },
  { id: "m2", label: () => "m²" },
  { id: "m3", label: () => "m³" },
  { id: "ha", label: () => "ha" },
  { id: "horas", label: () => tr("Horas", "Hours") },
  { id: "servico", label: () => tr("Serviço", "Service") },
  { id: "outra", label: () => tr("Outra unidade", "Other unit") },
];
const unidadeItem = (i) =>
  i.un === "outra" && i.unNome ? i.unNome : (UNIDADES_ITEM.find((u) => u.id === i.un) || UNIDADES_ITEM[0]).label();
// Mão de obra temporária: quantas vezes por ano se repete o total de diárias informado.
const DIARIAS_POR = [
  { id: "semana", label: () => tr("por semana", "per week"), vezes: () => 52 },
  { id: "mes", label: () => tr("por mês", "per month"), vezes: () => 12 },
  { id: "ano", label: () => tr("por ano", "per year"), vezes: () => 1 },
  { id: "ciclo", label: () => tr("por ciclo", "per cycle"), vezes: (cu, ciclosAno) => ciclosAno },
  { id: "outro", label: () => tr("outro período", "other period"), vezes: (cu) => +cu.moTempVezes || 0 },
];
const diariasPor = (cu) => DIARIAS_POR.find((d) => d.id === cu.moTempPor) || DIARIAS_POR[2];
// Mão de obra fixa: folha do ano inteiro (12 meses + 13º + 1/3 de férias) ou só os salários de cada ciclo.
const SALARIOS_ANO = 13.33;
const fixosPorCiclo = (cu) => cu.moFixosPor === "ciclo";
const salariosFixosAno = (cu, ciclosAno) =>
  fixosPorCiclo(cu) ? (+cu.moFixosSalariosCiclo || 0) * ciclosAno : SALARIOS_ANO;
// Ciclos por ano: calculados pela duração do ciclo ou informados pelo analista (zoo.ciclosAno).
const ciclosPossiveis = (z) => 365 / Math.max(1, z.cicloDias || 1);
const ciclosInformados = (z) => z.ciclosAno != null;
const ciclosPorAno = (z) => (ciclosInformados(z) ? Math.max(0, +z.ciclosAno || 0) : ciclosPossiveis(z));
// Juros sobre o capital investido: valor médio (50%) de construções e equipamentos e valor integral de
// licenças e projetos. A área fica de fora porque já tem o custo de oportunidade.
const pesoCapital = (i) => (i.classe === "terra" ? 0 : i.classe === "admin" ? 1 : 0.5);
const ESCALON = [
  { id: "unico", label: () => tr("Único povoamento", "Single stocking"), dias: null },
  { id: "semanal", label: () => tr("Povoamento semanal", "Weekly stocking"), dias: 7 },
  { id: "quinzenal", label: () => tr("Povoamento quinzenal", "Fortnightly stocking"), dias: 15 },
  { id: "mensal", label: () => tr("Povoamento mensal", "Monthly stocking"), dias: 30 },
  { id: "bimestral", label: () => tr("Povoamento bimestral", "Bimonthly stocking"), dias: 60 },
  { id: "trimestral", label: () => tr("Povoamento trimestral", "Quarterly stocking"), dias: 90 },
  { id: "semestral", label: () => tr("Povoamento semestral", "Semiannual stocking"), dias: 180 },
  { id: "anual", label: () => tr("Povoamento anual", "Annual stocking"), dias: 365 },
];

const GRAD5 = ["#1F9E76", "#86B94C", "#E3BE45", "#E08A3C", "#D2603A"];
const gradColor = (share, maxShare) =>
  !maxShare || maxShare <= 0 ? t.faint : GRAD5[Math.min(4, Math.max(0, Math.floor((share / maxShare) * 4.999)))];
// Caso-base do viveiro: Castilho-Barros et al. (2020), Aquaculture 515, 734551 — cenário de 3 ha, peixes de 700 g.
// Investimentos da Tabela 2 e custos da Tabela 3. O artigo converte os valores a US$ 1,00 = R$ 3,50 (abr/2018).
const abr18 = (reais) => reais / 3.5;
const VIVEIRO = {
  id: "viveiro",
  nome: "Viveiro escavado",
  base: "area",
  unidade: "m²",
  status: "calibrado",
  tipo: "Piscicultura de água doce",
  unidadeNome: "Viveiros",
  fase: "Engorda",
  // Como no artigo: sem rampa de produção e com o fluxo de caixa calculado sobre o CTP.
  params: { ...PARAMS, rampaAtiva: false, fluxoBase: "ctp" },
  zoo: {
    nUnidades: 3,
    areaPorUnidade: 1,
    densidade: 3,
    pesoInicial: 5e-4,
    pesoFinal: 0.7,
    mortalidade: 20,
    fca: 1.5,
    racaoBase: "final",
    cicloDias: 190,
    ciclosAno: 1,
    escalonamento: "unico",
    especie: "tilapia",
  },
  invest: [
    { nome: "Aquisição da área", v: 0, vida: 0, classe: "terra" },
    {
      nome: "Terraplenagem e construção dos viveiros",
      un: "horas",
      qtd: 24,
      v: abr18(150),
      vida: 0,
      classe: "civil",
      porUnidade: true,
    },
    { nome: "Escritório", un: "m2", qtd: 6, v: abr18(1200), vida: 10, classe: "civil" },
    { nome: "Galpão", un: "m2", qtd: 30, v: abr18(500), vida: 10, classe: "civil" },
    { nome: "Instalações elétricas", un: "conjunto", v: abr18(5000), vida: 10, classe: "civil" },
    { nome: "Rede de despesca (25 mm, 30 m)", v: abr18(1700), vida: 5, classe: "equip" },
    { nome: "Aeradores (2 hp)", qtd: 8, v: abr18(1890), vida: 5, classe: "equip" },
    { nome: "Tubo de PVC 100 mm", qtd: 25, v: abr18(180), vida: 5, classe: "equip" },
    { nome: "Tubo de PVC 150 mm", qtd: 5, v: abr18(200), vida: 5, classe: "equip" },
    { nome: "Joelho de PVC 100 mm", qtd: 10, v: abr18(35), vida: 5, classe: "equip" },
    { nome: "Balança de despesca (50 kg)", v: abr18(60), vida: 5, classe: "equip" },
    { nome: "Balança de precisão (10 kg)", v: abr18(138), vida: 5, classe: "equip" },
    { nome: "Balança de despesca (150 kg)", v: abr18(460), vida: 5, classe: "equip" },
    { nome: "Rede de biometria", v: abr18(60), vida: 5, classe: "equip" },
    { nome: "pHmetro", v: abr18(1100), vida: 5, classe: "equip" },
    { nome: "Licenciamento ambiental", un: "servico", v: abr18(6500), vida: 0, classe: "admin" },
    { nome: "Projeto e regularização (3%)", un: "servico", v: abr18(2069.64), vida: 0, classe: "admin" },
  ],
  custo: {
    precoAlevino: abr18(0.12),
    precoRacao: abr18(1.7),
    racoes: [{ cat: "Granulada 4 mm", preco: abr18(1.7), unidade: "kg", share: 100 }],
    // Um funcionário por hectare. A Tabela 3 traz US$ 1.866,67 por funcionário no ciclo, o que equivale
    // a 6,67 salários (metade dos 13,33 do ano) de US$ 280,00 (R$ 980,00).
    moFixosN: 3,
    moFixosSalario: abr18(980),
    moFixosPor: "ciclo",
    moFixosSalariosCiclo: 20 / 3,
    moFixosEncargos: 0.4,
    moTempN: 2,
    moTempCusto: abr18(150),
    moTempPeriodos: 1,
    moTempPor: "ciclo",
    outros: [{ nome: "Telefone", v: abr18(1800) }],
    insumos: [
      { nome: "Energia elétrica", unidade: "", v: abr18(16632) },
      { nome: "Fertilização química", unidade: "", v: abr18(3000) },
      { nome: "Calcário agrícola", unidade: "", v: abr18(600) },
    ],
  },
  receita: { precoProduto: abr18(4.7) },
  regimeArea: { ...REGIME_AREA },
  ctp: { ...CTP_CFG, remEmpregadorInc: true, remEmpregador: abr18(9800), jurosCapitalInc: true },
  proLabore: { incluir: false, valor: 6e3 },
  fin: { ...FIN_CFG },
  custeio: { ...CUSTEIO_CFG, programa: "pronamp", encSociaisInc: true },
};

const TANQUEREDE = {
  id: "tanquerede",
  nome: "Tanque-rede",
  base: "volume",
  unidade: "m³",
  status: "literatura",
  tipo: "Piscicultura de água doce",
  unidadeNome: "Tanques-rede",
  fase: "Engorda",
  params: { ...PARAMS },
  zoo: {
    nUnidades: 40,
    volUnidade: 6,
    densidade: 300,
    pesoInicial: 0.03,
    pesoFinal: 0.8,
    mortalidade: 12,
    fca: 1.6,
    cicloDias: 240,
    escalonamento: "unico",
    especie: "tilapia",
  },
  invest: [
    { nome: "Aquisição da área", v: 0, vida: 0, classe: "terra" },
    { nome: "Tanque-rede com rede", v: 600, vida: 8, classe: "equip", porUnidade: true },
    { nome: "Flutuadores e ancoragem (poitas)", un: "conjunto", v: 6e3, vida: 10, classe: "equip" },
    { nome: "Barco com motor", v: 6e3, vida: 10, classe: "equip" },
    { nome: "Equipamentos de despesca e apoio", un: "conjunto", v: 3500, vida: 5, classe: "equip" },
    { nome: "Licenciamento ambiental", un: "servico", v: 1857, vida: 0, classe: "admin" },
  ],
  custo: {
    precoAlevino: 0.06,
    precoRacao: 0.5,
    racoes: [{ cat: "Granulada 6 mm", preco: 0.5, unidade: "kg", share: 100 }],
    moFixosN: 2,
    moFixosSalario: 250,
    moFixosEncargos: 0.8,
    moTempN: 4,
    moTempCusto: 150,
    moTempPeriodos: 1,
    outros: [
      { nome: "Combustível (barco)", v: 3500 },
      { nome: "Manutenção de redes", v: 3e3 },
      { nome: "Sanidade e administrativo", v: 1200 },
    ],
  },
  receita: { precoProduto: 1.7 },
  regimeArea: { ...REGIME_AREA },
  ctp: { ...CTP_CFG },
  proLabore: { incluir: false, valor: 8e3 },
  fin: { ...FIN_CFG },
  custeio: { ...CUSTEIO_CFG },
};

const BIOFLOCOS = {
  id: "bioflocos",
  nome: "Bioflocos (BFT)",
  base: "volume",
  unidade: "m³",
  status: "literatura",
  tipo: "Piscicultura de água doce",
  unidadeNome: "Tanques de bioflocos",
  fase: "Engorda",
  params: { ...PARAMS },
  zoo: {
    nUnidades: 8,
    volUnidade: 50,
    densidade: 60,
    pesoInicial: 0.03,
    pesoFinal: 0.8,
    mortalidade: 10,
    fca: 1.3,
    cicloDias: 180,
    escalonamento: "unico",
    especie: "tilapia",
  },
  invest: [
    { nome: "Aquisição da área", v: 0, vida: 0, classe: "terra" },
    { nome: "Tanques circulares revestidos", v: 2800, vida: 12, classe: "civil", porUnidade: true },
    { nome: "Sistema de aeração intensa (sopradores e difusores)", un: "conjunto", v: 14e3, vida: 10, classe: "equip" },
    { nome: "Bombeamento, backup de energia e monitoramento", un: "conjunto", v: 8e3, vida: 8, classe: "equip" },
    { nome: "Equipamentos de despesca e apoio", un: "conjunto", v: 3500, vida: 5, classe: "equip" },
    { nome: "Licenciamento ambiental", un: "servico", v: 1857, vida: 0, classe: "admin" },
  ],
  custo: {
    precoAlevino: 0.06,
    precoRacao: 0.55,
    racoes: [{ cat: "Granulada 4 mm", preco: 0.55, unidade: "kg", share: 100 }],
    moFixosN: 1,
    moFixosSalario: 350,
    moFixosEncargos: 0.8,
    moTempN: 2,
    moTempCusto: 150,
    moTempPeriodos: 1,
    outros: [
      { nome: "Energia (aeração contínua)", v: 6e3 },
      { nome: "Fonte de carbono (melaço)", v: 600 },
      { nome: "Manutenção", v: 1500 },
      { nome: "Sanidade e administrativo", v: 900 },
    ],
  },
  receita: { precoProduto: 1.7 },
  regimeArea: { ...REGIME_AREA },
  ctp: { ...CTP_CFG },
  proLabore: { incluir: false, valor: 6e3 },
  fin: { ...FIN_CFG },
  custeio: { ...CUSTEIO_CFG },
};

function generico(id, nome, dens, invNomes, unidadeNome) {
  return {
    id,
    nome,
    base: "volume",
    unidade: "m³",
    status: "template",
    tipo: "Piscicultura de água doce",
    unidadeNome,
    fase: "Engorda",
    params: { ...PARAMS },
    zoo: {
      nUnidades: 10,
      volUnidade: 6,
      densidade: dens,
      pesoInicial: 0.03,
      pesoFinal: 0.8,
      mortalidade: 15,
      fca: 1.6,
      cicloDias: 210,
      escalonamento: "unico",
      especie: "tilapia",
    },
    invest: [
      { nome: "Aquisição da área", v: 0, vida: 0, classe: "terra" },
      { nome: invNomes[0], v: 1500, vida: 10, classe: "equip", porUnidade: true },
      { nome: invNomes[1], un: "conjunto", v: 6e3, vida: 10, classe: "equip" },
      { nome: invNomes[2], un: "conjunto", v: 4e3, vida: 8, classe: "equip" },
      { nome: "Equipamentos de apoio", un: "conjunto", v: 2500, vida: 5, classe: "equip" },
      { nome: "Licenciamento ambiental", un: "servico", v: 1857, vida: 0, classe: "admin" },
    ],
    custo: {
      precoAlevino: 0.06,
      precoRacao: 0.55,
      racoes: [{ cat: "Granulada 4 mm", preco: 0.55, unidade: "kg", share: 100 }],
      moFixosN: 1,
      moFixosSalario: 300,
      moFixosEncargos: 0.8,
      moTempN: 2,
      moTempCusto: 150,
      moTempPeriodos: 1,
      outros: [
        { nome: "Energia elétrica", v: 3e3 },
        { nome: "Manutenção", v: 1500 },
        { nome: "Sanidade e administrativo", v: 900 },
      ],
    },
    receita: { precoProduto: 1.7 },
    regimeArea: { ...REGIME_AREA },
    ctp: { ...CTP_CFG },
    proLabore: { incluir: false, valor: 6e3 },
    fin: { ...FIN_CFG },
    custeio: { ...CUSTEIO_CFG },
  };
}

const SYSTEM_LIST = [
  VIVEIRO,
  TANQUEREDE,
  BIOFLOCOS,
  generico(
    "aquaponia",
    "Aquaponia",
    120,
    ["Tanques de cultivo", "Bancadas hidropônicas (NFT)", "Bombas e filtração"],
    "Conjuntos de cultivo",
  ),
  generico(
    "tanqueelevado",
    "Tanque elevado",
    100,
    ["Tanques elevados (fibra)", "Estrutura de suporte", "Sistema hidráulico e aeração"],
    "Tanques elevados",
  ),
  generico(
    "caixadagua",
    "Caixa d'água",
    60,
    ["Caixas d'água adaptadas", "Sistema de aeração", "Sistema hidráulico"],
    "Caixas d'água",
  ),
  generico(
    "aquario",
    "Aquário",
    40,
    ["Aquários e tanques de vidro", "Filtração e aeração", "Iluminação e climatização"],
    "Aquários",
  ),
];

const SYSTEMS = Object.fromEntries(SYSTEM_LIST.map((s) => [s.id, s]));
const clone = (o) => JSON.parse(JSON.stringify(o));
const statusLabel = (s) =>
  s === "calibrado"
    ? tr("caso-base calibrado", "calibrated base case")
    : s === "literatura"
      ? tr("parâmetros de literatura", "literature parameters")
      : tr("template — a calibrar", "template — to calibrate");

function compute(S) {
  const N = Math.max(2, Math.round(S.params.horizonte));
  const z = S.zoo,
    cu = S.custo,
    cx = S.params.cambio;
  const baseTotal = S.base === "area" ? z.nUnidades * z.areaPorUnidade * 1e4 : z.nUnidades * z.volUnidade;
  const nInicial = baseTotal * z.densidade;
  const biomassaIni = nInicial * z.pesoInicial;
  const sobrev = 1 - z.mortalidade / 100;
  const nFinal = nInicial * sobrev;
  const ciclosAno = ciclosPorAno(z);
  const producao = nFinal * z.pesoFinal * ciclosAno;
  const biomassaFinal = nFinal * z.pesoFinal;
  // O FCA incide sobre o ganho de peso (padrão) ou sobre toda a biomassa final, conforme a escolha do analista.
  const biomassaFca = z.racaoBase === "final" ? biomassaFinal : Math.max(0, biomassaFinal - biomassaIni);
  const racaoKg = biomassaFca * z.fca * ciclosAno;
  const produtividade = producao / (baseTotal || 1);
  const proLab = S.proLabore && S.proLabore.incluir ? emUSD(S.proLabore, "valor", cx) : 0;
  const iv = (i) => invTotal(i, z.nUnidades, cx);
  const investTotal = S.invest.reduce((a, i) => a + iv(i), 0) + proLab;
  const depEquip = S.invest.reduce((a, i) => a + (CLS_EQUIP.includes(i.classe) && i.vida > 0 ? iv(i) / i.vida : 0), 0);
  const depCivil = S.invest.reduce((a, i) => a + (CLS_CIVIL.includes(i.classe) && i.vida > 0 ? iv(i) / i.vida : 0), 0);
  const depAnual = depEquip + depCivil;
  const cAlevinos = nInicial * emUSD(cu, "precoAlevino", cx) * ciclosAno;
  const precoRacaoEf = precoRacaoMedio(cu.racoes, cu.precoRacao, cx);
  const cRacao = racaoKg * precoRacaoEf;
  const cMOfixos = cu.moFixosN * emUSD(cu, "moFixosSalario", cx) * salariosFixosAno(cu, ciclosAno);
  const cMOtemp = cu.moTempN * emUSD(cu, "moTempCusto", cx) * cu.moTempPeriodos * diariasPor(cu).vezes(cu, ciclosAno);
  const cOutros = cu.outros.reduce((a, o) => a + emUSD(o, "v", cx), 0);
  // Insumos adicionais são informados por ciclo; o custo anual acompanha os ciclos do ano.
  const cInsumosCiclo = (cu.insumos || []).reduce((a, o) => a + emUSD(o, "v", cx), 0);
  const cInsumos = cInsumosCiclo * ciclosAno;
  const ra = S.regimeArea || { tipo: "propria" };
  const aluguel = ra.tipo !== "propria" ? emUSD(ra, "aluguel", cx) : 0;
  const coe = cAlevinos + cRacao + cMOfixos + cMOtemp + cOutros + cInsumos + aluguel;
  const encSociais = cMOfixos * (cu.moFixosEncargos || 0);
  const cust = S.custeio || CUSTEIO_CFG;
  const custAtivo = cust.ativo !== false;
  const pctCust = custAtivo ? (cust.pctFin != null ? cust.pctFin : 1) : 0;
  const expAnos = ((S.zoo.cicloDias || 0) + (cust.carenciaDias || 0)) / 365;
  const taxaCicloEf = !custAtivo
    ? 0
    : cust.modo === "anual"
      ? Math.pow(1 + (cust.taxaAA || 0), expAnos) - 1
      : cust.taxaEfetiva != null
        ? cust.taxaEfetiva
        : 0;
  const custeioFin = (coe + (cust.encSociaisInc ? encSociais : 0)) * pctCust;
  const encFinanceiros = custeioFin * taxaCicloEf;
  const cot = coe + encSociais + encFinanceiros + depEquip;
  const ctpCfg = S.ctp || {};
  const remEmpregador = ctpCfg.remEmpregadorInc ? emUSD(ctpCfg, "remEmpregador", cx) : 0;
  const amortizacao = ctpCfg.amortizacaoInc ? investTotal / N : 0;
  const custoOportArea = ra.tipo === "propria" ? emUSD(ra, "custoOport", cx) : 0;
  const jurosCapital = ctpCfg.jurosCapitalInc
    ? (ctpCfg.jurosCapitalTaxa || 0) * (S.invest.reduce((a, i) => a + iv(i) * pesoCapital(i), 0) + proLab)
    : 0;
  const ctp = cot + depCivil + remEmpregador + jurosCapital + amortizacao + custoOportArea;
  const preco = emUSD(S.receita, "precoProduto", cx);
  const rb = producao * preco;
  const loOperacional = rb - cot;
  const resultado = rb - ctp;
  const fluxoBaseId = (S.params && S.params.fluxoBase) === "ctp" ? "ctp" : "cot";
  const fluxoBaseVal = fluxoBaseId === "ctp" ? ctp : cot;
  const fluxoBaseLabel = fluxoBaseId === "ctp" ? "CTP" : "COT";
  const fluxoNet = rb - fluxoBaseVal;
  const ebitda = rb - coe - encSociais;
  const margemEbitda = rb ? (ebitda / rb) * 100 : 0;
  const variableCost = cRacao + cAlevinos + cInsumos;
  const contribVar = rb - variableCost;
  const fixedBase = fluxoBaseVal - variableCost;
  const rampaAtiva = !!(S.params && S.params.rampaAtiva);
  const rampaArr = rampaAtiva && Array.isArray(S.params.rampa) ? S.params.rampa : null;
  const rampaFatorY = (y) => (rampaArr ? (rampaArr[y - 1] != null ? rampaArr[y - 1] : 1) : 1);
  const netY = (y) => contribVar * rampaFatorY(y) - fixedBase;
  const fin = S.fin || {};
  const loan = fin.ativo ? Math.max(0, (fin.pctFin || 0) * investTotal) : 0;
  const ds = debtSchedule(
    loan,
    fin.taxaJuros || 0,
    Math.round(fin.carencia || 0),
    Math.max(1, Math.round(fin.prazo || 1)),
    fin.sistema || "sac",
    N,
  );
  const rows = [{ ano: 0, cf: -investTotal, cum: -investTotal }];
  const rowsEquity = [{ ano: 0, cf: -(investTotal - loan), cum: -(investTotal - loan) }];
  const dscrArr = [];
  let cum = -investTotal,
    cumE = -(investTotal - loan);
  for (let y = 1; y <= N; y++) {
    const nY = netY(y);
    cum += nY;
    rows.push({ ano: y, cf: nY, cum });
    const serv = ds[y - 1] ? ds[y - 1].servico : 0;
    const nE = nY - serv;
    cumE += nE;
    rowsEquity.push({ ano: y, cf: nE, cum: cumE });
    if (serv > 0) dscrArr.push({ ano: y, dscr: nY / serv });
  }
  const cfs = rows.map((r) => r.cf);
  const cfsEquity = rowsEquity.map((r) => r.cf);
  const tma = (S.params.tmaOficial || 0) + (S.params.tmaPremio || 0);
  const varTma = S.params.tmaVariacao || 0;
  const crfN = crf(S.params.taxaReinv, N);
  const vpl = npv(tma, cfs),
    vpla = vpl * crfN;
  const vplTaxaMenor = npv(Math.max(1e-4, tma - varTma), cfs),
    vplaTaxaMenor = vplTaxaMenor * crfN;
  const vplTaxaMaior = npv(tma + varTma, cfs),
    vplaTaxaMaior = vplTaxaMaior * crfN;
  const tir = irr(cfs),
    tirm = mirr(cfs, S.params.taxaReinv),
    pb = payback(cfs);
  const vplEquity = fin.ativo ? npv(tma, cfsEquity) : null;
  const tirEquity = fin.ativo ? irr(cfsEquity) : null;
  const pbEquity = fin.ativo ? payback(cfsEquity) : null;
  const dscrMin = dscrArr.length ? Math.min(...dscrArr.map((d) => d.dscr)) : null;
  const dscrMed = dscrArr.length ? dscrArr.reduce((a, d) => a + d.dscr, 0) / dscrArr.length : null;
  const rbc = (rb * N) / (investTotal + coe * N);
  const custoMedio = producao ? ctp / producao : 0;
  const coePie = [
    { name: tr("Ração", "Feed"), value: cRacao },
    { name: tr("Alevinos", "Fingerlings"), value: cAlevinos },
    { name: tr("Mão de obra", "Labour"), value: cMOfixos + cMOtemp },
    { name: tr("Outros diretos", "Direct other"), value: cOutros + aluguel },
    { name: tr("Insumos adicionais", "Extra inputs"), value: cInsumos },
  ].filter((e) => e.value > 0);
  const cotPie = [
    ...coePie,
    { name: tr("Encargos sociais", "Social charges"), value: encSociais },
    { name: tr("Encargos financeiros", "Financial charges"), value: encFinanceiros },
    { name: tr("Deprec. equipamentos", "Equip. deprec."), value: depEquip },
  ].filter((e) => e.value > 0);
  const custoPie = [...cotPie, { name: tr("Deprec. constr. civil", "Civil deprec."), value: depCivil }].filter(
    (e) => e.value > 0,
  );
  if (remEmpregador) custoPie.push({ name: tr("Remuneração do empregador", "Employer's pay"), value: remEmpregador });
  if (jurosCapital)
    custoPie.push({
      name: tr("Juros sobre o capital investido", "Interest on invested capital"),
      value: jurosCapital,
    });
  if (amortizacao) custoPie.push({ name: tr("Amortização", "Amortization"), value: amortizacao });
  if (custoOportArea)
    custoPie.push({ name: tr("Custo de oportunidade da área", "Area opportunity cost"), value: custoOportArea });
  const ca = ciclosAno || 1;
  const peC = producao / ca,
    peA = producao;
  const rbC = rb / ca,
    rbA = rb;
  const coeUn = producao ? coe / producao : 0,
    coeC = coe / ca,
    coeA = coe;
  const cotUn = producao ? cot / producao : 0,
    cotC = cot / ca,
    cotA = cot;
  const ctpUn = producao ? ctp / producao : 0,
    ctpC = ctp / ca,
    ctpA = ctp;
  const loUnid = preco - cotUn;
  const loUnidPct = preco ? (loUnid / preco) * 100 : 0;
  const loCiclo = rbC - cotC;
  const loCicloPct = rbC ? (loCiclo / rbC) * 100 : 0;
  const mbNovaLegado = loUnidPct;
  const mbSobre = (c) => (c ? ((rb - c) / c) * 100 : 0);
  const mbCoe = mbSobre(coe);
  const mbCot = mbSobre(cot);
  const mbCtp = mbSobre(ctp);
  const ilNova = rbA ? (loOperacional / rbA) * 100 : 0;
  const pnCoeC = preco ? coeC / preco : 0,
    pnCoeA = preco ? coeA / preco : 0;
  const pnCotC = preco ? cotC / preco : 0,
    pnCotA = preco ? cotA / preco : 0;
  const pnCtpC = preco ? ctpC / preco : 0,
    pnCtpA = preco ? ctpA / preco : 0;
  const pnCiclo = fluxoBaseId === "ctp" ? pnCtpC : pnCotC;
  const pnAno = fluxoBaseId === "ctp" ? pnCtpA : pnCotA;
  const ivpCicloAbs = peC - pnCiclo;
  const ivpCicloRel = peC ? pnCiclo / peC : 0;
  const ivpAnoAbs = peA - pnAno;
  const ind = {
    preco,
    peC,
    peA,
    rbC,
    rbA,
    coeUn,
    coeC,
    coeA,
    cotUn,
    cotC,
    cotA,
    ctpUn,
    ctpC,
    ctpA,
    loUnid,
    loUnidPct,
    loCiclo,
    loCicloPct,
    mbNovaLegado,
    mbCoe,
    mbCot,
    mbCtp,
    ilNova,
    pnCoeC,
    pnCoeA,
    pnCotC,
    pnCotA,
    pnCtpC,
    pnCtpA,
    pnCiclo,
    pnAno,
    ivpCicloAbs,
    ivpCicloRel,
    ivpAnoAbs,
    fluxoBaseId,
    fluxoBaseLabel,
  };
  return {
    N,
    baseTotal,
    nInicial,
    biomassaIni,
    nFinal,
    producao,
    biomassaFinal,
    racaoKg,
    produtividade,
    sobrev,
    ciclosAno,
    proLab,
    investTotal,
    depEquip,
    depCivil,
    depAnual,
    cAlevinos,
    cRacao,
    precoRacaoEf,
    cMOfixos,
    cMOtemp,
    cOutros,
    aluguel,
    coe,
    encSociais,
    encFinanceiros,
    cot,
    custAtivo,
    pctCust,
    taxaCicloEf,
    custeioFin,
    cust,
    remEmpregador,
    jurosCapital,
    amortizacao,
    custoOportArea,
    ctp,
    rb,
    loOperacional,
    resultado,
    fluxoBaseId,
    fluxoBaseVal,
    fluxoBaseLabel,
    fluxoNet,
    ebitda,
    margemEbitda,
    lo: resultado,
    rows,
    cfs,
    tma,
    varTma,
    vpl,
    vpla,
    vplTaxaMenor,
    vplaTaxaMenor,
    vplTaxaMaior,
    vplaTaxaMaior,
    tir,
    tirm,
    pb,
    rbc,
    custoMedio,
    coePie,
    cotPie,
    custoPie,
    cInsumosCiclo,
    cInsumos,
    variableCost,
    contribVar,
    fixedBase,
    rampaAtiva,
    rampaArr,
    rowsEquity,
    cfsEquity,
    ds,
    loan,
    dscrArr,
    dscrMin,
    dscrMed,
    vplEquity,
    tirEquity,
    pbEquity,
    fin,
    preco,
    ind,
  };
}

const SENS_VARS = [
  {
    key: "fca",
    label: () => tr("Fator de conversão alimentar (FCA)", "Feed conversion ratio (FCR)"),
    path: ["zoo", "fca"],
    levels: [1.2, 1.4, 1.5, 1.6, 1.8],
  },
  {
    key: "mort",
    label: () => tr("Mortalidade (%)", "Mortality (%)"),
    path: ["zoo", "mortalidade"],
    levels: [10, 15, 20, 25, 30],
  },
  { key: "dens", label: () => tr("Densidade", "Density"), path: ["zoo", "densidade"], levels: null },
  {
    key: "preco",
    label: () => tr("Preço de venda (US$/kg)", "Sale price (US$/kg)"),
    get: (S) => emUSD(S.receita, "precoProduto", S.params.cambio),
    set: (S, v) => gravar(S.receita, "precoProduto", v, "USD"),
    levels: null,
  },
  {
    key: "racao",
    label: () => tr("Preço da ração primária (US$/kg)", "Primary feed price (US$/kg)"),
    get: (S) => (S.custo.racoes && S.custo.racoes[0] ? precoRacaoKg(S.custo.racoes[0], S.params.cambio) : 0),
    set: (S, v) => {
      const r = S.custo.racoes && S.custo.racoes[0];
      if (!r) return;
      r.unidade = "kg";
      gravar(r, "preco", v, "USD");
    },
    levels: null,
  },
  {
    key: "mo",
    label: () => tr("Nº de funcionários fixos", "Fixed staff count"),
    path: ["custo", "moFixosN"],
    levels: [1, 2, 3, 4, 5],
  },
];

const RISK_INDS = [
  {
    key: "vpl",
    sh: () => tr("VPL", "NPV"),
    lab: () => tr("VPL — Valor Presente Líquido", "NPV — Net Present Value"),
    un: "money",
    get: (m) => m.vpl,
    thr: () => 0,
    dir: "gt",
  },
  {
    key: "vpla",
    sh: () => tr("VPLa", "ANPV"),
    lab: () => tr("VPLa — VPL anualizado", "ANPV — Annualized NPV"),
    un: "money",
    get: (m) => m.vpla,
    thr: () => 0,
    dir: "gt",
  },
  {
    key: "tir",
    sh: () => tr("TIR", "IRR"),
    lab: () => tr("TIR — Taxa Interna de Retorno", "IRR — Internal Rate of Return"),
    un: "pct",
    get: (m) => m.tir,
    thr: (m) => m.tma,
    dir: "gt",
  },
  {
    key: "tirm",
    sh: () => tr("TIRm", "MIRR"),
    lab: () => tr("TIRm — TIR modificada", "MIRR — Modified IRR"),
    un: "pct",
    get: (m) => m.tirm,
    thr: (m) => m.tma,
    dir: "gt",
  },
  {
    key: "rbc",
    sh: () => tr("RBC", "BCR"),
    lab: () => tr("RBC — Razão benefício-custo", "BCR — Benefit-cost ratio"),
    un: "num",
    get: (m) => m.rbc,
    thr: () => 1,
    dir: "gt",
  },
  {
    key: "pb",
    sh: () => tr("Payback", "Payback"),
    lab: () => tr("Payback descontado", "Discounted payback"),
    un: "anos",
    get: (m) => m.pb,
    thr: (m) => m.N,
    dir: "lt",
  },
  {
    key: "lo",
    sh: () => tr("LO", "OP"),
    lab: () => tr("LO — Lucro operacional (RB − COT)", "OP — Operating profit"),
    un: "money",
    get: (m) => m.loOperacional,
    thr: () => 0,
    dir: "gt",
  },
  {
    key: "ebitda",
    sh: () => "EBITDA",
    lab: () => tr("EBITDA", "EBITDA"),
    un: "money",
    get: (m) => m.ebitda,
    thr: () => 0,
    dir: "gt",
  },
];

const riskInd = (k) => RISK_INDS.find((x) => x.key === k) || RISK_INDS[0];
const riskPlot = (ri, v, cur, cx) =>
  v == null || isNaN(v) ? null : ri.un === "money" ? (cur === "BRL" ? v * cx : v) : ri.un === "pct" ? v * 100 : v;
const riskFmt = (ri, v, cur, cx) =>
  ri.key === "tir" && !tirExibivel(v)
    ? pctTIR(v)
    : v == null || isNaN(v)
      ? "—"
      : ri.un === "money"
        ? money(v, cur, cx)
        : ri.un === "pct"
          ? pct(v)
          : ri.un === "anos"
            ? nBR(v, 2) + " " + tr("anos", "yrs")
            : nBR(v, 2);
const riskAxis = (ri, cur) =>
  ri.sh() +
  (ri.un === "money"
    ? " (" + csym(cur) + ")"
    : ri.un === "pct"
      ? " (%)"
      : ri.un === "anos"
        ? " (" + tr("anos", "years") + ")"
        : "");
const riskTick = (ri, v) =>
  ri.un === "money"
    ? Math.abs(v) >= 1e3
      ? nBR(v / 1e3, 0) + "k"
      : nBR(v, 0)
    : ri.un === "pct"
      ? nBR(v, 0) + "%"
      : nBR(v, 1);
const getPath = (o, path) => path.reduce((x, k) => (x == null ? x : x[k]), o);
const setPath = (o, path, val) => {
  let x = o;
  for (let k = 0; k < path.length - 1; k++) x = x[path[k]];
  x[path[path.length - 1]] = val;
};

const CHART_COLORS = ["#0E5C55", "#14B8A6", "#5FBF9B", "#B9832E", "#D2603A", "#8A9A97", "#3E7CB1"];
const GRUPOS_IND = [
  ["prod", () => tr("Produção", "Production")],
  ["rec", () => tr("Receita", "Revenue")],
  ["coe", () => tr("COE — Custo Operacional Efetivo", "EOC — Effective Operating Cost")],
  ["cot", () => tr("COT — Custo Operacional Total", "TOC — Total Operating Cost")],
  ["ctp", () => tr("CTP — Custo Total da Produção", "TPC — Total Production Cost")],
  ["rent", () => tr("Rentabilidade", "Profitability")],
  ["fin", () => tr("Indicadores financeiros", "Financial indicators")],
  ["niv", () => tr("Nivelamento e viabilidade", "Break-even & viability")],
];

const IND_IDS = [
  "pe_ciclo",
  "pe_ano",
  "rb_ciclo",
  "rb_ano",
  "coe_un",
  "coe_ciclo",
  "coe_ano",
  "cot_un",
  "cot_ciclo",
  "cot_ano",
  "ctp_un",
  "ctp_ciclo",
  "ctp_ano",
  "lo_un",
  "lo_ciclo",
  "mb_coe",
  "mb_cot",
  "mb_ctp",
  "il",
  "ebitda",
  "tir",
  "tirm",
  "vpl_menor",
  "vpla_menor",
  "vpl_tma",
  "vpla_tma",
  "vpl_maior",
  "vpla_maior",
  "pn_coe_ciclo",
  "pn_coe_ano",
  "pn_cot_ciclo",
  "pn_cot_ano",
  "pn_ctp_ciclo",
  "pn_ctp_ano",
  "ivp_ciclo_abs",
  "ivp_ciclo_rel",
  "ivp_ano_abs",
];

function indicatorList(M, cur, cx) {
  const i = M.ind,
    kg = (v) => nBR(v) + " kg",
    perkg = (v) => money(v, cur, cx, 3) + "/kg",
    pc = (v) => nBR(v, 1) + "%";
  return [
    {
      id: "pe_ciclo",
      grupo: "prod",
      label: tr("Produção estimada / ciclo", "Estimated production / cycle"),
      value: kg(i.peC),
      sub: "PE/ciclo",
    },
    {
      id: "pe_ano",
      grupo: "prod",
      label: tr("Produção estimada / ano", "Estimated production / year"),
      value: kg(i.peA),
      sub: "PE/ano",
    },
    {
      id: "rb_ciclo",
      grupo: "rec",
      label: tr("Receita bruta / ciclo", "Gross revenue / cycle"),
      value: money(i.rbC, cur, cx),
      sub: "RB/ciclo",
    },
    {
      id: "rb_ano",
      grupo: "rec",
      label: tr("Receita bruta / ano", "Gross revenue / year"),
      value: money(i.rbA, cur, cx),
      sub: "RB/ano",
    },
    {
      id: "coe_un",
      grupo: "coe",
      label: tr("COE / unidade produzida", "EOC / unit produced"),
      value: perkg(i.coeUn),
      sub: "COE/kg",
    },
    {
      id: "coe_ciclo",
      grupo: "coe",
      label: tr("COE / ciclo", "EOC / cycle"),
      value: money(i.coeC, cur, cx),
      sub: "COE/ciclo",
    },
    {
      id: "coe_ano",
      grupo: "coe",
      label: tr("COE / ano", "EOC / year"),
      value: money(i.coeA, cur, cx),
      sub: "COE/ano",
    },
    {
      id: "cot_un",
      grupo: "cot",
      label: tr("COT / unidade produzida", "TOC / unit produced"),
      value: perkg(i.cotUn),
      sub: "COT/kg",
    },
    {
      id: "cot_ciclo",
      grupo: "cot",
      label: tr("COT / ciclo", "TOC / cycle"),
      value: money(i.cotC, cur, cx),
      sub: "COT/ciclo",
    },
    {
      id: "cot_ano",
      grupo: "cot",
      label: tr("COT / ano", "TOC / year"),
      value: money(i.cotA, cur, cx),
      sub: "COT/ano",
    },
    {
      id: "ctp_un",
      grupo: "ctp",
      label: tr("CTP / unidade produzida", "TPC / unit produced"),
      value: perkg(i.ctpUn),
      sub: "CTP/kg",
    },
    {
      id: "ctp_ciclo",
      grupo: "ctp",
      label: tr("CTP / ciclo", "TPC / cycle"),
      value: money(i.ctpC, cur, cx),
      sub: "CTP/ciclo",
    },
    {
      id: "ctp_ano",
      grupo: "ctp",
      label: tr("CTP / ano", "TPC / year"),
      value: money(i.ctpA, cur, cx),
      sub: "CTP/ano",
    },
    {
      id: "lo_un",
      grupo: "rent",
      label: tr("Lucro operacional / unidade", "Operating profit / unit"),
      value: perkg(i.loUnid),
      sub: pc(i.loUnidPct) + " " + tr("do preço", "of price"),
      tone: i.loUnid >= 0 ? t.econ : t.neg,
    },
    {
      id: "lo_ciclo",
      grupo: "rent",
      label: tr("Lucro operacional / ciclo", "Operating profit / cycle"),
      value: money(i.loCiclo, cur, cx),
      sub: pc(i.loCicloPct) + " " + tr("da RB", "of GR"),
      tone: i.loCiclo >= 0 ? t.econ : t.neg,
    },
    {
      id: "mb_coe",
      grupo: "rent",
      label: tr("Margem bruta sobre o COE", "Gross margin on EOC"),
      value: pc(i.mbCoe),
      sub: "(RB − COE) ÷ COE",
      tone: i.mbCoe >= 0 ? t.econ : t.neg,
    },
    {
      id: "mb_cot",
      grupo: "rent",
      label: tr("Margem bruta sobre o COT", "Gross margin on TOC"),
      value: pc(i.mbCot),
      sub: "(RB − COT) ÷ COT",
      tone: i.mbCot >= 0 ? t.econ : t.neg,
    },
    {
      id: "mb_ctp",
      grupo: "rent",
      label: tr("Margem bruta sobre o CTP", "Gross margin on TPC"),
      value: pc(i.mbCtp),
      sub: "(RB − CTP) ÷ CTP",
      tone: i.mbCtp >= 0 ? t.econ : t.neg,
    },
    {
      id: "il",
      grupo: "rent",
      label: tr("Índice de lucratividade (IL)", "Profitability index (PI)"),
      value: pc(i.ilNova),
      sub: "LO ÷ RB",
    },
    {
      id: "ebitda",
      grupo: "rent",
      label: "EBITDA",
      value: money(M.ebitda, cur, cx),
      sub: tr("margem ", "margin ") + nBR(M.margemEbitda, 1) + "%",
    },
    {
      id: "tir",
      grupo: "fin",
      label: "TIR / IRR",
      value: pctTIR(M.tir),
      sub: tirExibivel(M.tir) ? tr("Taxa Interna de Retorno", "Internal Rate of Return") : notaNC(),
      tone: M.tir != null && M.tir >= M.tma ? t.pos : t.neg,
    },
    { id: "tirm", grupo: "fin", label: "TIRm / MIRR", value: pct(M.tirm), sub: tr("TIR modificada", "Modified IRR") },
    {
      id: "vpl_menor",
      grupo: "fin",
      label: tr("VPL abaixo da TMA", "NPV below MAR"),
      value: money(M.vplTaxaMenor, cur, cx),
      sub: "TMA−Δ " + pct(M.tma - M.varTma),
      tone: M.vplTaxaMenor >= 0 ? t.gold : t.neg,
    },
    {
      id: "vpla_menor",
      grupo: "fin",
      label: tr("VPLa abaixo da TMA", "ANPV below MAR"),
      value: money(M.vplaTaxaMenor, cur, cx),
      sub: "TMA−Δ",
    },
    {
      id: "vpl_tma",
      grupo: "fin",
      label: tr("VPL na TMA", "NPV at MAR"),
      value: money(M.vpl, cur, cx),
      sub: "TMA " + pct(M.tma),
      tone: M.vpl >= 0 ? t.gold : t.neg,
    },
    {
      id: "vpla_tma",
      grupo: "fin",
      label: tr("VPLa na TMA", "ANPV at MAR"),
      value: money(M.vpla, cur, cx),
      sub: "TMA",
    },
    {
      id: "vpl_maior",
      grupo: "fin",
      label: tr("VPL acima da TMA", "NPV above MAR"),
      value: money(M.vplTaxaMaior, cur, cx),
      sub: "TMA+Δ " + pct(M.tma + M.varTma),
      tone: M.vplTaxaMaior >= 0 ? t.gold : t.neg,
    },
    {
      id: "vpla_maior",
      grupo: "fin",
      label: tr("VPLa acima da TMA", "ANPV above MAR"),
      value: money(M.vplaTaxaMaior, cur, cx),
      sub: "TMA+Δ",
    },
    {
      id: "pn_coe_ciclo",
      grupo: "niv",
      label: tr("Ponto de nivelamento (COE) / ciclo", "Break-even (EOC) / cycle"),
      value: kg(i.pnCoeC),
      sub: "COE/ciclo ÷ preço",
    },
    {
      id: "pn_coe_ano",
      grupo: "niv",
      label: tr("Ponto de nivelamento (COE) / ano", "Break-even (EOC) / year"),
      value: kg(i.pnCoeA),
      sub: "COE/ano ÷ preço",
    },
    {
      id: "pn_cot_ciclo",
      grupo: "niv",
      label: tr("Ponto de nivelamento (COT) / ciclo", "Break-even (TOC) / cycle"),
      value: kg(i.pnCotC),
      sub: "COT/ciclo ÷ preço",
    },
    {
      id: "pn_cot_ano",
      grupo: "niv",
      label: tr("Ponto de nivelamento (COT) / ano", "Break-even (TOC) / year"),
      value: kg(i.pnCotA),
      sub: "COT/ano ÷ preço",
    },
    {
      id: "pn_ctp_ciclo",
      grupo: "niv",
      label: tr("Ponto de nivelamento (CTP) / ciclo", "Break-even (TPC) / cycle"),
      value: kg(i.pnCtpC),
      sub: "CTP/ciclo ÷ preço",
    },
    {
      id: "pn_ctp_ano",
      grupo: "niv",
      label: tr("Ponto de nivelamento (CTP) / ano", "Break-even (TPC) / year"),
      value: kg(i.pnCtpA),
      sub: "CTP/ano ÷ preço",
    },
    {
      id: "ivp_ciclo_abs",
      grupo: "niv",
      label: tr("Índice de viab. da produtividade / ciclo", "Productivity viability index / cycle"),
      value: kg(i.ivpCicloAbs),
      sub: "PE/ciclo − PN/ciclo (" + i.fluxoBaseLabel + ")",
      tone: i.ivpCicloAbs >= 0 ? t.pos : t.neg,
    },
    {
      id: "ivp_ciclo_rel",
      grupo: "niv",
      label: tr("IVP relativo / ciclo", "Relative PVI / cycle"),
      value: nBR(i.ivpCicloRel, 2),
      sub: "(PN/ciclo)/(PE/ciclo) (" + i.fluxoBaseLabel + ")",
      tone: i.ivpCicloRel <= 1 ? t.pos : t.neg,
    },
    {
      id: "ivp_ano_abs",
      grupo: "niv",
      label: tr("Índice de viab. da produtividade / ano", "Productivity viability index / year"),
      value: kg(i.ivpAnoAbs),
      sub: "PE/ano − PN/ano (" + i.fluxoBaseLabel + ")",
      tone: i.ivpAnoAbs >= 0 ? t.pos : t.neg,
    },
  ];
}

// Artigos sugeridos para comparação (aba Artigos). DOIs conferidos no registro oficial (Crossref) em 29/12/2026.
// nac: periódico publicado no Brasil · sis, tipo e esp: a que avaliações o artigo se aplica · ind: indicadores em comum.
const ARTIGOS = [
  {
    id: "castilho2020",
    autor: "Castilho-Barros, L. et al.",
    ano: "2020",
    titulo: "Economic feasibility of tilapia culture in southern Brazil: A small-scale farm model",
    per: "Aquaculture",
    vol: "v. 515, p. 734551",
    doi: "10.1016/j.aquaculture.2019.734551",
    nac: false,
    sis: ["viveiro"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tilapia"],
    ind: ["tir", "pb", "custo", "racao", "fca"],
    rel: {
      pt: "Modelo de referência do motor: tilápia em viveiros de 1 a 5 ha em Santa Catarina, 3 peixes/m², FCA de 1,5. A ração pesou de 54% a 70% nos custos e as áreas de 1 e 2 ha saíram inviáveis. Serve para conferir escala e peso da ração.",
      en: "Reference model of the engine: tilapia in 1 to 5 ha ponds in Santa Catarina, 3 fish/m², FCR of 1.5. Feed took 54% to 70% of costs, and the 1 and 2 ha areas were not viable. Useful to check scale and the weight of feed.",
      de: "Referenzmodell des Rechenkerns: Tilapia in Teichen von 1 bis 5 ha in Santa Catarina, 3 Fische/m², FCR 1,5. Futter machte 54 % bis 70 % der Kosten aus; 1 und 2 ha waren nicht wirtschaftlich. Hilfreich für Größe und Futteranteil.",
    },
  },
  {
    id: "siqueira2021",
    autor: "Siqueira, R. P. et al.",
    ano: "2021",
    titulo:
      "Viabilidade econômica da produção da tilápia do Nilo como atividade secundária em propriedades rurais no Estado do Rio de Janeiro",
    per: "Research, Society and Development",
    vol: "v. 10, n. 2, p. e38010212502",
    doi: "10.33448/rsd-v10i2.12502",
    nac: true,
    sis: [],
    tipo: ["Piscicultura de água doce"],
    esp: ["tilapia"],
    ind: ["tir", "pb", "racao"],
    rel: {
      pt: "Dez propriedades do Rio de Janeiro com tilápia como renda secundária. Custo médio de R$ 4,51/kg, ração em 66% do custo, TIR de 188% e retorno em 0,65 ano. Referência alta para pequenas propriedades.",
      en: "Ten properties in Rio de Janeiro with tilapia as secondary income. Average cost of R$ 4.51/kg, feed at 66% of cost, IRR of 188% and payback of 0.65 year. A high reference point for small farms.",
      de: "Zehn Betriebe in Rio de Janeiro mit Tilapia als Nebenerwerb. Durchschnittskosten R$ 4,51/kg, Futter 66 % der Kosten, IRR 188 % und Amortisation in 0,65 Jahren. Ein hoher Vergleichswert für Kleinbetriebe.",
    },
  },
  {
    id: "routledge2026",
    autor: "Routledge, E. A. B. et al.",
    ano: "2026",
    titulo:
      "Análise econômica e de sensibilidade da produção da tilápia-do-nilo em viveiros escavados no Distrito Federal",
    per: "Desafios: Revista Interdisciplinar da UFT",
    vol: "v. 13, n. 1, p. 55-68",
    doi: "10.20873/vol13n1202613",
    nac: true,
    sis: ["viveiro"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tilapia"],
    ind: ["lo", "fca", "racao"],
    rel: {
      pt: "Estudo de caso com prejuízo de R$ 2,32/kg por causa da conversão alimentar alta e do preço abaixo do equilíbrio. Dez por cento a mais de preço ou de produção já reverteria a perda. Bom contraste para a sensibilidade de FCA e preço.",
      en: "Case study with a loss of R$ 2.32/kg caused by high feed conversion and a price below break-even. Ten per cent more price or output would reverse the loss. A good contrast for FCR and price sensitivity.",
      de: "Fallstudie mit einem Verlust von R$ 2,32/kg wegen hoher Futterverwertung und eines Preises unter der Gewinnschwelle. Zehn Prozent mehr Preis oder Produktion würden ihn ausgleichen. Guter Kontrast für die Sensitivität von FCR und Preis.",
    },
  },
  {
    id: "yuan2017",
    autor: "Yuan, Y. et al.",
    ano: "2017",
    titulo: "Economic profitability of tilapia farming in China",
    per: "Aquaculture International",
    vol: "v. 25, n. 3, p. 1253-1264",
    doi: "10.1007/s10499-017-0111-8",
    nac: false,
    sis: ["viveiro"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tilapia"],
    ind: ["mb", "custo"],
    rel: {
      pt: "Tilápia na China em fazendas pequenas, médias e grandes. As grandes têm o maior custo e a maior margem, e o preço de venda é o fator que mais mexe no lucro, seguido da ração. Compare com o tornado da aba Resultados.",
      en: "Tilapia in China on small, medium and large farms. Large farms have the highest cost and the highest margin, and sale price moves profit the most, followed by feed. Compare it with the tornado in the Results tab.",
      de: "Tilapia in China in kleinen, mittleren und großen Betrieben. Große haben die höchsten Kosten und die höchste Marge; der Verkaufspreis beeinflusst den Gewinn am stärksten, danach das Futter. Vergleichbar mit dem Tornado unter Ergebnisse.",
    },
  },
  {
    id: "dorantes2023",
    autor: "Dorantes-de-la-O, J. C. R. et al.",
    ano: "2023",
    titulo: "Bioeconomic modelling in tilapia aquaculture: A review",
    per: "Reviews in Aquaculture",
    vol: "v. 15, n. 4, p. 1765-1777",
    doi: "10.1111/raq.12817",
    nac: false,
    sis: ["viveiro", "tanquerede", "bioflocos"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tilapia"],
    ind: ["risco"],
    rel: {
      pt: "Revisão de 68 artigos de modelagem bioeconômica publicados entre 1994 e 2020, 12 deles com tilápia. Ajuda a justificar a estrutura do modelo e aponta a falta de ferramentas fáceis de usar, lacuna que a plataforma ocupa.",
      en: "Review of 68 bioeconomic modelling papers published from 1994 to 2020, 12 of them on tilapia. It helps justify the model structure and points to the lack of easy-to-use tools, a gap this platform addresses.",
      de: "Übersicht über 68 Arbeiten zur bioökonomischen Modellierung (1994–2020), davon 12 zu Tilapia. Stützt den Modellaufbau und nennt den Mangel an leicht nutzbaren Werkzeugen, eine Lücke, die diese Plattform füllt.",
    },
  },
  {
    id: "brande2023",
    autor: "Brande, M. R. et al.",
    ano: "2023",
    titulo: "Economic and financial risks of commercial tilapia cage culture in a neotropical reservoir",
    per: "Heliyon",
    vol: "v. 9, n. 6, p. e16336",
    doi: "10.1016/j.heliyon.2023.e16336",
    nac: false,
    sis: ["tanquerede"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tilapia"],
    ind: ["pb", "risco"],
    rel: {
      pt: "Tilápia em tanques-rede num reservatório brasileiro, com Monte Carlo por escala. Acima de 51 mil m³ o risco cai e a rentabilidade melhora; na menor escala, há 51% de chance de risco médio a médio-alto. Compare com a sua simulação.",
      en: "Tilapia cages in a Brazilian reservoir, with Monte Carlo by scale. Above 51 thousand m³ risk falls and profitability improves; at the smallest scale there is a 51% chance of medium to medium-high risk. Compare it with your simulation.",
      de: "Tilapia in Netzgehegen in einem brasilianischen Stausee, mit Monte Carlo nach Betriebsgröße. Über 51.000 m³ sinkt das Risiko; in der kleinsten Größe liegt es mit 51 % Wahrscheinlichkeit bei mittel bis mittelhoch. Vergleichen Sie Ihre Simulation.",
    },
  },
  {
    id: "costa2017",
    autor: "Costa, J. I. et al.",
    ano: "2017",
    titulo: "Productive performance and economic evaluation of tilapia stocked in different times of the year",
    per: "Revista Brasileira de Zootecnia",
    vol: "v. 46, n. 7, p. 553-559",
    doi: "10.1590/s1806-92902017000700001",
    nac: true,
    sis: ["tanquerede"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tilapia"],
    ind: ["custo", "il"],
    rel: {
      pt: "Fazenda paulista com 2.706 m³ de tanques-rede e 400 t/ano. Avalia como a época do povoamento altera a duração do ciclo, o custo e a rentabilidade. Útil para discutir o escalonamento e os ciclos por ano adotados.",
      en: "Farm in São Paulo with 2,706 m³ of net cages and 400 t/year. It assesses how stocking time changes cycle length, cost and profitability. Useful to discuss the staggering and cycles per year adopted.",
      de: "Betrieb in São Paulo mit 2.706 m³ Netzgehegen und 400 t/Jahr. Untersucht, wie der Besatzzeitpunkt Zyklusdauer, Kosten und Rentabilität verändert. Nützlich für die Diskussion von Staffelung und Zyklen pro Jahr.",
    },
  },
  {
    id: "simoes2015",
    autor: "Simões, D.; Gouvea, A. C. F.",
    ano: "2015",
    titulo: "Método de Monte Carlo aplicado a economicidade do cultivo de Tilápia-do-Nilo em tanques-rede",
    per: "Archivos de Zootecnia",
    vol: "v. 64, n. 245, p. 41-48",
    doi: "10.21071/az.v64i245.373",
    nac: false,
    sis: ["tanquerede"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tilapia"],
    ind: ["vpl", "tir", "risco"],
    rel: {
      pt: "Projeto de 10 tanques-rede no centro-oeste paulista, 14.500 kg por ciclo e preço de US$ 1,70/kg, avaliado por Monte Carlo. É o mesmo preço usado no caso-base de tanque-rede, o que facilita comparar as distribuições.",
      en: "Project with 10 net cages in midwestern São Paulo, 14,500 kg per cycle and a price of US$ 1.70/kg, assessed by Monte Carlo. It is the same price as the net-cage base case, which makes the distributions easy to compare.",
      de: "Projekt mit 10 Netzgehegen im mittleren Westen von São Paulo, 14.500 kg je Zyklus und US$ 1,70/kg, mit Monte Carlo bewertet. Derselbe Preis wie im Basisfall Netzgehege, was den Vergleich der Verteilungen erleichtert.",
    },
  },
  {
    id: "costa2018a",
    autor: "Costa, J. I.; Martins, M. I. E.; Ayroza, D. M. M. R.",
    ano: "2018",
    titulo: "Impacto do controle do mexilhão-dourado no custo de produção de tilápia em tanques-rede",
    per: "Boletim do Instituto de Pesca",
    vol: "v. 44, n. 1, p. 110-115",
    doi: "10.20950/1678-2305.2018.284",
    nac: true,
    sis: ["tanquerede"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tilapia"],
    ind: ["custo"],
    rel: {
      pt: "Mede um custo que costuma ficar fora do orçamento: o controle do mexilhão-dourado somou R$ 0,45/kg nas pisciculturas grandes e R$ 1,00/kg nas pequenas e médias. Confira se o seu custo por kg inclui essa manutenção.",
      en: "Measures a cost often left out of budgets: golden mussel control added R$ 0.45/kg on large farms and R$ 1.00/kg on small and medium ones. Check whether your cost per kg includes this maintenance.",
      de: "Misst Kosten, die im Budget oft fehlen: Die Bekämpfung der Goldmuschel kostete R$ 0,45/kg in großen und R$ 1,00/kg in kleinen und mittleren Betrieben. Prüfen Sie, ob Ihre Kosten je kg diese Wartung enthalten.",
    },
  },
  {
    id: "silva2012",
    autor: "Silva, J. R. et al.",
    ano: "2012",
    titulo: "Produção de pacu em tanques-rede no reservatório de Itaipu, Brasil: retorno econômico",
    per: "Archivos de Zootecnia",
    vol: "v. 61, n. 234, p. 245-254",
    doi: "10.4321/s0004-05922012000200009",
    nac: false,
    sis: ["tanquerede"],
    tipo: ["Piscicultura de água doce"],
    esp: ["pacu", "tambacu"],
    ind: ["il", "fca"],
    rel: {
      pt: "Pacu em 160 tanques-rede. Com conversão de 3,58 a lucratividade foi de −17%; com 2,49 e venda a R$ 4,00/kg chegou a 32%. Mostra o quanto o índice de lucratividade depende do FCA em peixes nativos.",
      en: "Pacu in 160 net cages. With an FCR of 3.58 profitability was −17%; with 2.49 and a price of R$ 4.00/kg it reached 32%. It shows how much the profitability index depends on FCR in native species.",
      de: "Pacu in 160 Netzgehegen. Bei FCR 3,58 lag die Rentabilität bei −17 %; bei 2,49 und R$ 4,00/kg erreichte sie 32 %. Zeigt, wie stark der Rentabilitätsindex bei einheimischen Arten vom FCR abhängt.",
    },
  },
  {
    id: "silva2025",
    autor: "Silva, A. C. C. et al.",
    ano: "2025",
    titulo: "Production cost of tambaqui (Colossoma macropomum) and tambatinga and tambacu hybrids in net cages",
    per: "Acta Amazonica",
    vol: "v. 55",
    doi: "10.1590/1809-4392202301632",
    nac: true,
    sis: ["tanquerede"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tambaqui", "tambacu"],
    ind: ["custo"],
    rel: {
      pt: "Compara tambaqui, tambatinga e tambacu em tanques-rede por 402 dias. O COT médio do tambaqui ficou 32% abaixo do da tambatinga e 48% abaixo do do tambacu. Apoia a escolha da espécie quando o custo por kg pesa na decisão.",
      en: "Compares tambaqui, tambatinga and tambacu in net cages over 402 days. The average TOC of tambaqui was 32% lower than tambatinga and 48% lower than tambacu. It supports species choice when cost per kg drives the decision.",
      de: "Vergleicht Tambaqui, Tambatinga und Tambacu in Netzgehegen über 402 Tage. Die GBK von Tambaqui lagen 32 % unter Tambatinga und 48 % unter Tambacu. Hilft bei der Artenwahl, wenn die Kosten je kg entscheiden.",
    },
  },
  {
    id: "barros2012",
    autor: "Barros, A. F.; Martins, M. I. E. G.",
    ano: "2012",
    titulo: "Performance and economic indicators of a large scale fish farming in Mato Grosso, Brazil",
    per: "Revista Brasileira de Zootecnia",
    vol: "v. 41, n. 6, p. 1325-1331",
    doi: "10.1590/s1516-35982012000600001",
    nac: true,
    sis: ["viveiro"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tambaqui", "pacu", "tambacu"],
    ind: ["il", "mb", "fca"],
    rel: {
      pt: "Peixes redondos em 30 viveiros e 131 ha em Mato Grosso, custo total de R$ 3,15/kg. O melhor viveiro teve IL de 38% com FCA de 1,7; o pior, prejuízo com FCA de 2,6. Mostra a variação entre viveiros da mesma fazenda.",
      en: "Round fish in 30 ponds and 131 ha in Mato Grosso, total cost of R$ 3.15/kg. The best pond had a PI of 38% with an FCR of 1.7; the worst made a loss with an FCR of 2.6. It shows the variation between ponds on one farm.",
      de: "Rundfische in 30 Teichen auf 131 ha in Mato Grosso, Gesamtkosten R$ 3,15/kg. Der beste Teich hatte 38 % Rentabilität bei FCR 1,7, der schlechteste Verlust bei FCR 2,6. Zeigt die Streuung zwischen Teichen eines Betriebs.",
    },
  },
  {
    id: "schneider2026",
    autor: "Schneider, S. E.; Acioly, T. M. S.; Docema, M. L.",
    ano: "2026",
    titulo:
      "Economic sustainability of tambatinga (Colossoma macropomum × Piaractus brachypomus) farming in tropical earthen ponds under small-scale aquaculture conditions in Brazil",
    per: "Discover Agriculture",
    vol: "v. 4, n. 1",
    doi: "10.1007/s44279-026-00656-7",
    nac: false,
    sis: ["viveiro"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tambaqui", "tambacu"],
    ind: ["tir", "vpl", "pb", "mb", "il"],
    rel: {
      pt: "Tambatinga em viveiros de pequena escala em Mato Grosso, dois ciclos. Custo perto de R$ 7,00/kg, TIR de 96% e 59% e retorno em 1,2 e 2,0 anos. Boa referência recente para nativos em viveiro escavado.",
      en: "Tambatinga in small-scale ponds in Mato Grosso, two cycles. Cost near R$ 7.00/kg, IRR of 96% and 59% and payback of 1.2 and 2.0 years. A good recent reference for native fish in earthen ponds.",
      de: "Tambatinga in kleinen Teichen in Mato Grosso, zwei Zyklen. Kosten um R$ 7,00/kg, IRR 96 % und 59 %, Amortisation in 1,2 und 2,0 Jahren. Gute aktuelle Referenz für einheimische Fische in Erdteichen.",
    },
  },
  {
    id: "lima2020",
    autor: "Lima, C. A. S. et al.",
    ano: "2020",
    titulo:
      "Socioeconomic and profitability analysis of tambaqui Colossoma macropomum fish farming in the state of Amazonas, Brazil",
    per: "Aquaculture Economics & Management",
    vol: "v. 24, n. 4, p. 406-421",
    doi: "10.1080/13657305.2020.1765895",
    nac: false,
    sis: ["viveiro"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tambaqui"],
    ind: ["risco"],
    rel: {
      pt: "Avalia a viabilidade, a atratividade e o risco do investimento em tambaqui no Amazonas. Compare os indicadores de retorno e a leitura de risco com os da sua avaliação de peixes nativos.",
      en: "Assesses the viability, attractiveness and investment risk of tambaqui farming in Amazonas. Compare its return indicators and risk reading with those of your native-fish assessment.",
      de: "Bewertet Wirtschaftlichkeit, Attraktivität und Investitionsrisiko der Tambaqui-Zucht in Amazonas. Vergleichen Sie Renditekennzahlen und Risikobewertung mit Ihrer Analyse einheimischer Fische.",
    },
  },
  {
    id: "costa2018b",
    autor: "Costa, J. I. et al.",
    ano: "2018",
    titulo: "Productive performance and economic evaluation of tambaqui roelo in excavated fishponds, Manaus, Brazil",
    per: "Revista Agro@mbiente On-line",
    vol: "v. 12, n. 3, p. 234",
    doi: "10.18227/1982-8470ragro.v12i3.4895",
    nac: true,
    sis: ["viveiro"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tambaqui"],
    ind: ["il", "racao", "fca"],
    rel: {
      pt: "Oito projetos de tambaqui em viveiros perto de Manaus. A ração foi 70% do COT e a lucratividade passou de 20%, mas o preço variou de R$ 4,10 a R$ 10,00/kg conforme o canal de venda. Ajuda a definir a faixa de preço da sensibilidade.",
      en: "Eight tambaqui pond projects near Manaus. Feed was 70% of TOC and profitability exceeded 20%, but price ranged from R$ 4.10 to R$ 10.00/kg depending on the sales channel. It helps set the price range for sensitivity.",
      de: "Acht Tambaqui-Teichprojekte bei Manaus. Futter machte 70 % der GBK aus, die Rentabilität lag über 20 %, doch der Preis schwankte je nach Absatzweg von R$ 4,10 bis R$ 10,00/kg. Hilft bei der Preisspanne der Sensitivität.",
    },
  },
  {
    id: "castro2020",
    autor: "Castro, D. R. C. et al.",
    ano: "2020",
    titulo:
      "Custo de produção e rentabilidade da criação de tambaqui Colossoma macropomum no estado do Pará, Amazônia, Brasil",
    per: "Research, Society and Development",
    vol: "v. 9, n. 9, p. e58996522",
    doi: "10.33448/rsd-v9i9.6522",
    nac: true,
    sis: ["viveiro", "tanquerede"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tambaqui"],
    ind: ["tir", "vpl", "pb"],
    rel: {
      pt: "Tambaqui no Pará em 12 viveiros e em 12 gaiolas flutuantes. A TIR foi de 25% nos dois casos, com retorno em 4,9 anos nos viveiros e 3,6 anos nas gaiolas. Permite comparar os dois sistemas com a mesma espécie.",
      en: "Tambaqui in Pará in 12 ponds and in 12 floating cages. IRR was 25% in both, with payback of 4.9 years in ponds and 3.6 years in cages. It allows the two systems to be compared for the same species.",
      de: "Tambaqui in Pará in 12 Teichen und 12 schwimmenden Käfigen. Der IRR lag in beiden Fällen bei 25 %, die Amortisation bei 4,9 Jahren (Teiche) und 3,6 Jahren (Käfige). Erlaubt den Systemvergleich bei gleicher Art.",
    },
  },
  {
    id: "belchior2017",
    autor: "Belchior, E. B.; Dalchiavon, F. C.",
    ano: "2017",
    titulo: "Viabilidade econômica da produção de tambaqui no município de Ariquemes-RO",
    per: "Boletim do Instituto de Pesca",
    vol: "v. 43, n. 3, p. 373-384",
    doi: "10.20950/1678-2305.2017v43n3p373",
    nac: true,
    sis: ["viveiro"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tambaqui"],
    ind: ["lo", "racao"],
    rel: {
      pt: "Tambaqui em viveiro, ciclo de 420 dias. A receita pagou o COT, mas não o custo total, e a renda líquida foi negativa. A ração foi 74% do COE. Exemplo de projeto que parece viável pelo COT e não pelo CTP.",
      en: "Tambaqui in ponds, 420-day cycle. Revenue covered TOC but not total cost, and net income was negative. Feed was 74% of EOC. An example of a project that looks viable on TOC but not on TPC.",
      de: "Tambaqui im Teich, Zyklus von 420 Tagen. Der Erlös deckte die GBK, aber nicht die Gesamtkosten; das Nettoergebnis war negativ. Futter: 74 % der EBK. Beispiel für ein Projekt, das nach GBK tragfähig wirkt, nach GPK nicht.",
    },
  },
  {
    id: "takahashi2004",
    autor: "Takahashi, L. S. et al.",
    ano: "2004",
    titulo: "Economic viability of the piauçu Leporinus macrocephalus (Garavello & Britski, 1988) production",
    per: "Scientia Agricola",
    vol: "v. 61, n. 2, p. 228-233",
    doi: "10.1590/s0103-90162004000200017",
    nac: true,
    sis: ["viveiro"],
    tipo: ["Piscicultura de água doce"],
    esp: [],
    ind: ["tir", "vpl", "pb", "rbc"],
    rel: {
      pt: "Piauçu em viveiros, com TIR de 9%, retorno em 8,3 anos e relação benefício-custo de 1,01, considerado pouco atraente. Serve como limite inferior ao avaliar espécies nativas em viveiro.",
      en: "Piauçu in ponds, with an IRR of 9%, payback of 8.3 years and a benefit-cost ratio of 1.01, considered unattractive. It works as a lower bound when assessing native species in ponds.",
      de: "Piauçu in Teichen mit IRR 9 %, Amortisation in 8,3 Jahren und Nutzen-Kosten-Verhältnis 1,01, als wenig attraktiv bewertet. Dient als untere Grenze bei einheimischen Arten im Teich.",
    },
  },
  {
    id: "barbosa2020",
    autor: "Barbosa, A. S. et al.",
    ano: "2020",
    titulo: "Economic analysis of family trout farming in Southern Brazil",
    per: "Aquaculture International",
    vol: "v. 28, n. 5, p. 2111-2120",
    doi: "10.1007/s10499-020-00580-7",
    nac: false,
    sis: [],
    tipo: ["Piscicultura de água doce"],
    esp: [],
    ind: ["tir", "pb", "racao"],
    rel: {
      pt: "Truticultura familiar na Serra Catarinense em duas escalas (10,8 e 32,4 t/ano). TIR de 18% e 19% e retorno em menos de 6 anos. Faixa realista de retorno para a produção familiar de água doce.",
      en: "Family trout farming in the Santa Catarina highlands at two scales (10.8 and 32.4 t/year). IRR of 18% and 19% and payback under 6 years. A realistic return range for family freshwater production.",
      de: "Familiäre Forellenzucht im Hochland von Santa Catarina in zwei Größen (10,8 und 32,4 t/Jahr). IRR 18 % und 19 %, Amortisation unter 6 Jahren. Realistische Renditespanne für familiäre Süßwasserbetriebe.",
    },
  },
  {
    id: "silva2022b",
    autor: "Silva, L. R. B. et al.",
    ano: "2022",
    titulo: "Tilapicultura em Sistema de Bioflocos: um Investimento Rentável no Estado do Pará?",
    per: "Fronteiras: Journal of Social, Technological and Environmental Science",
    vol: "v. 11, n. 1, p. 302-314",
    doi: "10.21664/2238-8869.2022v11i1.p302-314",
    nac: true,
    sis: ["bioflocos"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tilapia"],
    ind: ["custo", "fca"],
    rel: {
      pt: "Tilápia em bioflocos para 30 t/ano, FCA de 1,4 e custo de R$ 7,57/kg. Vender a R$ 7,00/kg é inviável e o melhor resultado sai a R$ 10,00/kg. Mostra que, nesse sistema, o preço de venda decide a viabilidade.",
      en: "Tilapia in biofloc for 30 t/year, FCR of 1.4 and cost of R$ 7.57/kg. Selling at R$ 7.00/kg is not viable and the best result comes at R$ 10.00/kg. In this system the sale price decides viability.",
      de: "Tilapia im Biofloc-System für 30 t/Jahr, FCR 1,4 und Kosten von R$ 7,57/kg. Bei R$ 7,00/kg nicht wirtschaftlich, am besten bei R$ 10,00/kg. In diesem System entscheidet der Verkaufspreis.",
    },
  },
  {
    id: "bezerra2025",
    autor: "Bezerra, G. A. et al.",
    ano: "2025",
    titulo: "Economic Feasibility and Risk Analysis of Nile Tilapia Juveniles Reared in a Biofloc Technology System",
    per: "Aquaculture Journal",
    vol: "v. 5, n. 2, p. 9",
    doi: "10.3390/aquacj5020009",
    nac: false,
    sis: ["bioflocos"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tilapia"],
    ind: ["il", "risco"],
    rel: {
      pt: "Juvenis de tilápia em bioflocos. Alevinos foram 33% do custo operacional, a estufa 28% do investimento, e 87% das simulações deram lucro. Compare com a probabilidade do seu Monte Carlo na fase de recria.",
      en: "Tilapia juveniles in biofloc. Fingerlings were 33% of operating cost, the greenhouse 28% of investment, and 87% of simulations were profitable. Compare it with your Monte Carlo probability in the juvenile phase.",
      de: "Tilapia-Jungfische im Biofloc-System. Setzlinge: 33 % der Betriebskosten, Gewächshaus: 28 % der Investition; 87 % der Simulationen mit Gewinn. Vergleichen Sie Ihre Monte-Carlo-Wahrscheinlichkeit in der Aufzuchtphase.",
    },
  },
  {
    id: "rego2017",
    autor: "Rego, M. A. S. et al.",
    ano: "2017",
    titulo:
      "Financial viability of inserting the biofloc technology in a marine shrimp Litopenaeus vannamei farm: a case study in the state of Pernambuco, Brazil",
    per: "Aquaculture International",
    vol: "v. 25, n. 1, p. 473-483",
    doi: "10.1007/s10499-016-0044-7",
    nac: false,
    sis: ["bioflocos", "viveiro"],
    tipo: ["Carcinicultura"],
    esp: [],
    ind: ["tir", "vpl", "il"],
    rel: {
      pt: "Camarão em bioflocos e em viveiro convencional na mesma fazenda. O bioflocos custou oito vezes mais e teve VPL maior; o convencional teve TIR 4,5 vezes maior (132%). Mostra por que VPL e TIR podem apontar escolhas diferentes.",
      en: "Shrimp in biofloc and in conventional ponds on one farm. Biofloc cost eight times more and had a higher NPV; the conventional system had a 4.5 times higher IRR (132%). It shows why NPV and IRR can point to different choices.",
      de: "Garnelen im Biofloc-System und in konventionellen Teichen desselben Betriebs. Biofloc kostete achtmal so viel und hatte den höheren NPV, das konventionelle System einen 4,5-mal höheren IRR (132 %). NPV und IRR können Verschiedenes nahelegen.",
    },
  },
  {
    id: "almeida2021",
    autor: "Almeida, M. S. et al.",
    ano: "2021",
    titulo:
      "Bioeconomic analysis of the production of marine shrimp in greenhouses using the biofloc technology system",
    per: "Aquaculture International",
    vol: "v. 29, n. 2, p. 723-741",
    doi: "10.1007/s10499-021-00653-1",
    nac: false,
    sis: ["bioflocos"],
    tipo: ["Carcinicultura"],
    esp: [],
    ind: ["tir", "tirm", "vpl", "pb", "fca", "risco"],
    rel: {
      pt: "Camarão em estufas com bioflocos, FCA de 1,3. Com peso final de 12 g, TIR de 41%, TIRm de 21% e retorno em 2 anos e 4 meses; com 15 g, a TIR vai a 89%. Traz quase todos os indicadores que a plataforma calcula.",
      en: "Shrimp in biofloc greenhouses, FCR of 1.3. At a final weight of 12 g, IRR of 41%, MIRR of 21% and payback of 2 years and 4 months; at 15 g the IRR rises to 89%. It reports almost every indicator the platform computes.",
      de: "Garnelen in Biofloc-Gewächshäusern, FCR 1,3. Bei 12 g Endgewicht IRR 41 %, MIRR 21 %, Amortisation in 2 Jahren und 4 Monaten; bei 15 g steigt der IRR auf 89 %. Enthält fast alle Kennzahlen der Plattform.",
    },
  },
  {
    id: "almeida2022",
    autor: "Almeida, M. S. et al.",
    ano: "2022",
    titulo:
      "Economic analysis of intensive and super-intensive Litopenaeus vannamei shrimp production in a Biofloc Technology system",
    per: "Boletim do Instituto de Pesca",
    vol: "v. 48, e692",
    doi: "10.20950/10.20950/1678-2305/bip.2022.48.e692",
    nac: true,
    sis: ["bioflocos"],
    tipo: ["Carcinicultura"],
    esp: [],
    ind: ["tir", "tirm", "vpl", "pb"],
    rel: {
      pt: "Compara produção intensiva em viveiros e superintensiva em estufas, ambas com bioflocos. TIR de 20,5% e retorno em 4,1 anos nas duas, com investimento acima de US$ 760 mil. Referência para projetos de camarão de maior porte.",
      en: "Compares intensive production in ponds and super-intensive production in greenhouses, both with biofloc. IRR of 20.5% and payback of 4.1 years in both, with investment above US$ 760 thousand. A reference for larger shrimp projects.",
      de: "Vergleicht intensive Produktion in Teichen und superintensive in Gewächshäusern, beide mit Biofloc. IRR 20,5 % und Amortisation in 4,1 Jahren bei über US$ 760.000 Investition. Referenz für größere Garnelenprojekte.",
    },
  },
  {
    id: "barreto2026",
    autor: "Barreto, O. J. S. et al.",
    ano: "2026",
    titulo:
      "Productive and economic performance of an indoor intensive culture of Penaeus vannamei: comparing biofloc versus recirculating systems",
    per: "Ocean and Coastal Research",
    vol: "v. 74",
    doi: "10.1590/2675-2824074.25205",
    nac: true,
    sis: ["bioflocos", "tanqueelevado"],
    tipo: ["Carcinicultura"],
    esp: [],
    ind: ["tir", "vpl", "pb", "fca"],
    rel: {
      pt: "Camarão em tanques de fibra: a recirculação teve FCA de 1,42, contra 1,89 no bioflocos. A TIR ficou entre 19% e 68% conforme sobrevivência e preço. Ajuda a escolher entre os dois sistemas em pequena escala.",
      en: "Shrimp in fibreglass tanks: recirculation had an FCR of 1.42 against 1.89 in biofloc. IRR ranged from 19% to 68% depending on survival and price. It helps choose between the two systems at small scale.",
      de: "Garnelen in Glasfasertanks: Kreislaufanlage mit FCR 1,42 gegenüber 1,89 im Biofloc-System. IRR je nach Überleben und Preis 19 % bis 68 %. Hilft bei der Wahl zwischen beiden Systemen im Kleinmaßstab.",
    },
  },
  {
    id: "castilho2014",
    autor: "Castilho-Barros, L.; Barreto, O. J. S.; Henriques, M. B.",
    ano: "2014",
    titulo:
      "The economic viability for the production of live baits of White Shrimp (Litopenaeus schmitti) in recirculation culture system",
    per: "Aquaculture International",
    vol: "v. 22, n. 6, p. 1925-1935",
    doi: "10.1007/s10499-014-9792-4",
    nac: false,
    sis: ["tanqueelevado", "caixadagua"],
    tipo: ["Carcinicultura"],
    esp: [],
    ind: ["tir", "vpl", "pb", "il"],
    rel: {
      pt: "Camarão-branco para isca viva em recirculação, com dois cenários e dois preços. No melhor deles, TIR de 11,7%, retorno em 5,7 anos e IL de 21%; a US$ 0,35 houve prejuízo. Usa a mesma estrutura COE, COT e CTP da plataforma.",
      en: "White shrimp for live bait in recirculation, with two scenarios and two prices. In the best one, IRR of 11.7%, payback of 5.7 years and PI of 21%; at US$ 0.35 there was a loss. It uses the same EOC, TOC and TPC structure as the platform.",
      de: "Weiße Garnele als Lebendköder in Kreislaufanlage, zwei Szenarien und zwei Preise. Im besten Fall IRR 11,7 %, Amortisation 5,7 Jahre und Rentabilitätsindex 21 %; bei US$ 0,35 Verlust. Gleiche Struktur EBK, GBK und GPK wie die Plattform.",
    },
  },
  {
    id: "santosfilho2016",
    autor: "Santos-Filho, L. G. et al.",
    ano: "2016",
    titulo:
      "Utilização de indicadores de viabilidade econômica na produção de tilápia (Oreochromis niloticus) em sistema de recirculação: estudo de caso de uma piscicultura de pequena escala em Parnaíba-PI",
    per: "Organizações Rurais & Agroindustriais",
    vol: "v. 18, n. 4, p. 304-314",
    doi: "10.21714/2238-68902016v18n4p304",
    nac: true,
    sis: ["tanqueelevado", "caixadagua"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tilapia"],
    ind: ["tir", "vpl", "pb", "mb"],
    rel: {
      pt: "Tilápia em três tanques com recirculação, 660 kg por ano e investimento de R$ 9,4 mil. TIR de 19,4% e retorno no quinto ano. Escala próxima à de projetos em caixa d'água ou tanque elevado.",
      en: "Tilapia in three recirculating tanks, 660 kg per year and an investment of R$ 9.4 thousand. IRR of 19.4% and payback in the fifth year. A scale close to water-tank and raised-tank projects.",
      de: "Tilapia in drei Kreislauftanks, 660 kg pro Jahr und R$ 9.400 Investition. IRR 19,4 % und Amortisation im fünften Jahr. Größenordnung ähnlich wie bei Wassertank- und Hochtankprojekten.",
    },
  },
  {
    id: "ngoc2016",
    autor: "Ngoc, P. T. A. et al.",
    ano: "2016",
    titulo: "Economic feasibility of recirculating aquaculture systems in pangasius farming",
    per: "Aquaculture Economics & Management",
    vol: "v. 20, n. 2, p. 185-200",
    doi: "10.1080/13657305.2016.1156190",
    nac: false,
    sis: ["tanqueelevado"],
    tipo: ["Piscicultura de água doce"],
    esp: [],
    ind: ["vpl", "risco"],
    rel: {
      pt: "Panga no Vietnã: com recirculação, o VPL das fazendas grandes subiu de US$ 589 mil para US$ 916 mil por ha, com 99% de chance de lucro. Preço, produtividade, alevino, ração e investimento inicial são os fatores decisivos.",
      en: "Pangasius in Vietnam: with recirculation, the NPV of large farms rose from US$ 589 thousand to US$ 916 thousand per ha, with a 99% chance of profit. Price, yield, fingerlings, feed and initial investment are the decisive factors.",
      de: "Pangasius in Vietnam: Mit Kreislaufanlage stieg der NPV großer Betriebe von US$ 589.000 auf US$ 916.000 je ha, bei 99 % Gewinnwahrscheinlichkeit. Entscheidend sind Preis, Ertrag, Setzlinge, Futter und Anfangsinvestition.",
    },
  },
  {
    id: "arifa2022",
    autor: "Arifa et al.",
    ano: "2022",
    titulo:
      "Economic feasibility of Pabda and stinging catfish culture in recirculating aquaculture systems (RAS) in Bangladesh",
    per: "Aquaculture International",
    vol: "v. 30, n. 1, p. 445-465",
    doi: "10.1007/s10499-021-00807-1",
    nac: false,
    sis: ["tanqueelevado"],
    tipo: ["Piscicultura de água doce"],
    esp: [],
    ind: ["tir", "vpl", "pb"],
    rel: {
      pt: "Dois bagres em recirculação: um teve TIR de 4% e retorno em mais de 15 anos; o outro, TIR de 16% e retorno em 6 anos. Os autores atribuem a diferença à menor produção e ao cultivo mais longo do primeiro.",
      en: "Two catfish in recirculation: one had an IRR of 4% and payback of over 15 years; the other, an IRR of 16% and payback of 6 years. The authors attribute the difference to the lower output and longer culture of the first.",
      de: "Zwei Welsarten in Kreislaufanlagen: eine mit IRR 4 % und über 15 Jahren Amortisation, die andere mit 16 % und 6 Jahren. Die Autoren führen den Unterschied auf geringere Produktion und längere Haltung der ersten zurück.",
    },
  },
  {
    id: "henriques2019",
    autor: "Henriques, M. B. et al.",
    ano: "2019",
    titulo:
      "Economic feasibility for the production of live baits of lambari (Deuterodon iguape) in recirculation system",
    per: "Boletim do Instituto de Pesca",
    vol: "v. 45, n. 4, e516",
    doi: "10.20950/1678-2305.2019.45.4.516",
    nac: true,
    sis: ["tanqueelevado", "caixadagua"],
    tipo: ["Piscicultura de água doce"],
    esp: ["lambari"],
    ind: ["tirm", "vpl", "pb"],
    rel: {
      pt: "Lambari para isca viva em 12 tanques de 1.500 L, ciclos de 60 dias. No melhor cenário (US$ 0,30 por peixe e 90% de sobrevivência), TIRm de 33% e retorno em 0,9 ano. Referência para peixes pequenos vendidos por unidade.",
      en: "Lambari for live bait in 12 tanks of 1,500 L, 60-day cycles. In the best scenario (US$ 0.30 per fish and 90% survival), MIRR of 33% and payback of 0.9 year. A reference for small fish sold per unit.",
      de: "Lambari als Lebendköder in 12 Tanks à 1.500 L, 60-Tage-Zyklen. Im besten Szenario (US$ 0,30 je Fisch, 90 % Überleben) MIRR 33 % und Amortisation in 0,9 Jahren. Referenz für kleine, stückweise verkaufte Fische.",
    },
  },
  {
    id: "castilho2018",
    autor: "Castilho-Barros, L. et al.",
    ano: "2018",
    titulo:
      "Economic evaluation of the commercial production between Brazilian samphire and whiteleg shrimp in an aquaponics system",
    per: "Aquaculture International",
    vol: "v. 26, n. 5, p. 1187-1206",
    doi: "10.1007/s10499-018-0277-8",
    nac: false,
    sis: ["aquaponia"],
    tipo: ["Carcinicultura"],
    esp: [],
    ind: ["tir", "vpl", "mb", "il"],
    rel: {
      pt: "Aquaponia marinha com camarão e sarcocórnia. A TIR foi de 1% a 15% conforme o preço da planta (US$ 9 a 11/kg). Referência para projetos com duas receitas no mesmo investimento.",
      en: "Marine aquaponics with shrimp and samphire. IRR ranged from 1% to 15% depending on the plant price (US$ 9 to 11/kg). A reference for projects with two revenues from one investment.",
      de: "Marine Aquaponik mit Garnelen und Queller. Der IRR lag je nach Pflanzenpreis (US$ 9 bis 11/kg) bei 1 % bis 15 %. Referenz für Projekte mit zwei Erlösquellen aus einer Investition.",
    },
  },
  {
    id: "barbieri2025",
    autor: "Barbieri, E. et al.",
    ano: "2025",
    titulo:
      "Economics of small-scale urban aquaponics in Brazil: a case study on Astyanax lacustris and Lactuca sativa",
    per: "Aquaculture International",
    vol: "v. 33, n. 6, p. 622",
    doi: "10.1007/s10499-025-02306-z",
    nac: false,
    sis: ["aquaponia"],
    tipo: ["Piscicultura de água doce"],
    esp: ["lambari"],
    ind: ["mb", "il", "rbc"],
    rel: {
      pt: "Aquaponia urbana de lambari e alface para isca viva e peixe ornamental. Na isca viva, a relação benefício-custo foi de 1,36 a 2,31 e a mão de obra pesou 59% do custo. Usa MB e IL como a plataforma, em matriz de preços.",
      en: "Urban aquaponics of lambari and lettuce for live bait and ornamental fish. For live bait the benefit-cost ratio ranged from 1.36 to 2.31 and labour was 59% of cost. It uses GM and PI like the platform, in a price matrix.",
      de: "Urbane Aquaponik mit Lambari und Salat für Lebendköder und Zierfische. Bei Ködern Nutzen-Kosten-Verhältnis 1,36 bis 2,31, Arbeit 59 % der Kosten. Nutzt Bruttomarge und Rentabilitätsindex wie die Plattform, in einer Preismatrix.",
    },
  },
  {
    id: "medeiros2026",
    autor: "Medeiros, R. M. S. et al.",
    ano: "2026",
    titulo: "Economic viability of juveniles tilapia and arugula production integrated in aquaponics in system NFT",
    per: "Anais da Academia Brasileira de Ciências",
    vol: "v. 98, n. 1",
    doi: "10.1590/0001-3765202620231188",
    nac: true,
    sis: ["aquaponia"],
    tipo: ["Piscicultura de água doce"],
    esp: ["tilapia"],
    ind: ["tir", "vpl", "pb"],
    rel: {
      pt: "Juvenis de tilápia com rúcula em bancadas NFT. As densidades de 40 e 60 peixes/m³ foram viáveis e a de 20 não. Ajuda a testar a densidade mínima que sustenta um projeto de aquaponia.",
      en: "Tilapia juveniles with arugula on NFT benches. Densities of 40 and 60 fish/m³ were viable and 20 was not. It helps test the minimum density that sustains an aquaponics project.",
      de: "Tilapia-Jungfische mit Rucola auf NFT-Bänken. Dichten von 40 und 60 Fischen/m³ waren wirtschaftlich, 20 nicht. Hilft, die Mindestdichte für ein Aquaponikprojekt zu prüfen.",
    },
  },
  {
    id: "navarro2019",
    autor: "Navarro, R. D. et al.",
    ano: "2019",
    titulo:
      "Analysis of the financial viability of the aquaponics (fish farming and hydroponics) system using the Monte Carlo method",
    per: "Revista Brasileira de Agropecuária Sustentável",
    vol: "v. 9, n. 4, p. 20-26",
    doi: "10.21206/rbas.v9i04.6315",
    nac: true,
    sis: ["aquaponia"],
    tipo: ["Piscicultura de água doce"],
    esp: [],
    ind: ["tir", "vpl", "risco"],
    rel: {
      pt: "Aquaponia de pequena escala em Brasília, com Monte Carlo: 57% de probabilidade de atingir VPL de R$ 118 mil e TIR de 37%. A compra da terra foi mais de 60% do custo. Mostra o efeito de incluir ou não a área.",
      en: "Small-scale aquaponics in Brasília, with Monte Carlo: a 57% probability of reaching an NPV of R$ 118 thousand and an IRR of 37%. Land purchase was over 60% of cost. It shows the effect of including the area or not.",
      de: "Kleine Aquaponikanlage in Brasília mit Monte Carlo: 57 % Wahrscheinlichkeit für NPV R$ 118.000 und IRR 37 %. Der Grunderwerb machte über 60 % der Kosten aus. Zeigt, was der Einbezug der Fläche bewirkt.",
    },
  },
  {
    id: "tokunaga2015",
    autor: "Tokunaga, K. et al.",
    ano: "2015",
    titulo: "Economics of Small-scale Commercial Aquaponics in Hawai‘i",
    per: "Journal of the World Aquaculture Society",
    vol: "v. 46, n. 1, p. 20-32",
    doi: "10.1111/jwas.12173",
    nac: false,
    sis: ["aquaponia"],
    tipo: ["Piscicultura de água doce"],
    esp: [],
    ind: ["tirm", "risco"],
    rel: {
      pt: "Modelo baseado em três fazendas comerciais de aquaponia. TIRm de 7,4%, e uma queda de 11% na receita já inviabiliza o investimento. Contraponto prudente para resultados muito altos em aquaponia.",
      en: "Model based on three commercial aquaponics farms. MIRR of 7.4%, and an 11% drop in revenue already makes the investment unviable. A cautious counterpoint to very high aquaponics results.",
      de: "Modell auf Basis von drei kommerziellen Aquaponikbetrieben. MIRR 7,4 %; schon 11 % weniger Erlös machen die Investition unwirtschaftlich. Vorsichtiger Gegenpol zu sehr hohen Aquaponikergebnissen.",
    },
  },
  {
    id: "folorunso2026",
    autor: "Folorunso, E. A.; Gebauer, R.; Mraz, J.",
    ano: "2026",
    titulo: "Economic Viability of Aquaponics Across Global Climate Zones: A Meta-Analytical Assessment",
    per: "Reviews in Aquaculture",
    vol: "v. 18, n. 1",
    doi: "10.1111/raq.70102",
    nac: false,
    sis: ["aquaponia"],
    tipo: ["Piscicultura de água doce"],
    esp: [],
    ind: ["pb", "custo"],
    rel: {
      pt: "Metanálise da rentabilidade da aquaponia por zona climática. Climas tropicais aparecem com custo menor de energia e mão de obra e melhor retorno, mas os autores pedem cautela com os dados. Situa o seu projeto num quadro mundial.",
      en: "Meta-analysis of aquaponics profitability by climate zone. Tropical climates show lower energy and labour costs and better returns, but the authors ask for caution with the data. It places your project in a global picture.",
      de: "Metaanalyse der Rentabilität von Aquaponik nach Klimazone. Tropische Klimate zeigen weniger Energie- und Arbeitskosten und bessere Erträge, doch die Autoren mahnen zur Vorsicht. Ordnet Ihr Projekt weltweit ein.",
    },
  },
  {
    id: "bezerra2016",
    autor: "Bezerra, T. R. Q. et al.",
    ano: "2016",
    titulo:
      "Economic analysis of cobia (Rachycentron canadum) cage culture in large- and small-scale production systems in Brazil",
    per: "Aquaculture International",
    vol: "v. 24, n. 2, p. 609-622",
    doi: "10.1007/s10499-015-9951-2",
    nac: false,
    sis: ["tanquerede"],
    tipo: ["Piscicultura marinha"],
    esp: [],
    ind: ["vpl", "pb", "fca"],
    rel: {
      pt: "Bijupirá em gaiolas: operação industrial em Recife (US$ 1,5 milhão, retorno em 3,9 anos) e familiar no Rio de Janeiro (US$ 16 mil, 2,1 anos). A industrial é mais sensível a FCA e preço. Útil para discutir escala no mar.",
      en: "Cobia in cages: an industrial operation in Recife (US$ 1.5 million, payback of 3.9 years) and a family one in Rio de Janeiro (US$ 16 thousand, 2.1 years). The industrial one is more sensitive to FCR and price. Useful to discuss scale at sea.",
      de: "Cobia in Käfigen: Industriebetrieb in Recife (US$ 1,5 Mio., Amortisation 3,9 Jahre) und Familienbetrieb in Rio de Janeiro (US$ 16.000, 2,1 Jahre). Der industrielle reagiert stärker auf FCR und Preis. Nützlich für Größenfragen im Meer.",
    },
  },
  {
    id: "silvafm2022",
    autor: "Silva, F. M.; Cerqueira, V. R.; Mello, G. L.",
    ano: "2022",
    titulo: "Economic analysis of common snook, Centropomus undecimalis, cultured in floating cages in southern Brazil",
    per: "Agropecuária Catarinense",
    vol: "v. 35, n. 3, p. 62-69",
    doi: "10.52945/rac.v35i3.1472",
    nac: true,
    sis: ["tanquerede"],
    tipo: ["Piscicultura marinha"],
    esp: [],
    ind: ["tir", "vpl", "custo", "fca"],
    rel: {
      pt: "Robalo-flecha em 20 gaiolas de 225 m³, ciclo de dois anos e CTP de US$ 6,79/kg. Recomenda FCA abaixo de 1,6 e preço acima de US$ 8,39/kg. Dá metas claras para projetos de peixe marinho.",
      en: "Common snook in 20 cages of 225 m³, two-year cycle and TPC of US$ 6.79/kg. It recommends an FCR below 1.6 and a price above US$ 8.39/kg. It gives clear targets for marine fish projects.",
      de: "Snook in 20 Käfigen à 225 m³, Zweijahreszyklus und GPK von US$ 6,79/kg. Empfiehlt FCR unter 1,6 und einen Preis über US$ 8,39/kg. Klare Zielwerte für Meeresfischprojekte.",
    },
  },
  {
    id: "sergio2025",
    autor: "Sergio, M. P. et al.",
    ano: "2025",
    titulo:
      "Economic feasibility of small-scale aquaculture of scallop (Nodipecten nodosus) and cobia (Rachycentron canadum) in a multi-trophic system on the southeastern Atlantic coast",
    per: "Ocean and Coastal Research",
    vol: "v. 73",
    doi: "10.1590/2675-2824073.24139",
    nac: true,
    sis: ["tanquerede"],
    tipo: ["Piscicultura marinha", "Pectinicultura"],
    esp: [],
    ind: ["tir", "tirm", "vpl", "pb"],
    rel: {
      pt: "Vieira e bijupirá sozinhos e em cultivo integrado. A vieira isolada teve TIR de 35%, TIRm de 19% e retorno em 3,7 anos, o menor resultado dos três; o integrado ficou um pouco à frente nos preços altos. TMA adotada: 12%.",
      en: "Scallop and cobia alone and in integrated culture. Scallop alone had an IRR of 35%, MIRR of 19% and payback of 3.7 years, the lowest of the three; the integrated system was slightly ahead at high prices. MAR adopted: 12%.",
      de: "Jakobsmuschel und Cobia einzeln und integriert. Die Muschel allein: IRR 35 %, MIRR 19 %, Amortisation 3,7 Jahre, das schwächste der drei Ergebnisse; integriert lag bei hohen Preisen leicht vorn. MAR: 12 %.",
    },
  },
  {
    id: "bergamo2021",
    autor: "Bergamo, G. C. A. et al.",
    ano: "2021",
    titulo:
      "Economic feasibility of mussel (Perna perna) and cobia (Rachycentron canadum) produced in a multi-trophic system",
    per: "Aquaculture International",
    vol: "v. 29, n. 5, p. 1909-1924",
    doi: "10.1007/s10499-021-00762-x",
    nac: false,
    sis: ["tanquerede"],
    tipo: ["Piscicultura marinha", "Mitilicultura"],
    esp: [],
    ind: ["tir", "vpl", "pb"],
    rel: {
      pt: "Mexilhão e bijupirá em monocultivo e integrados, com variações de 20% e 40% em preços e produtividade. O sistema integrado foi o mais viável e o mais resistente às variações. Compare com a sua análise de sensibilidade.",
      en: "Mussel and cobia in monoculture and integrated, with 20% and 40% variations in prices and productivity. The integrated system was the most viable and the most resilient. Compare it with your sensitivity analysis.",
      de: "Miesmuschel und Cobia in Monokultur und integriert, mit Schwankungen von 20 % und 40 % bei Preisen und Produktivität. Das integrierte System war am wirtschaftlichsten und robustesten. Vergleichen Sie Ihre Sensitivitätsanalyse.",
    },
  },
  {
    id: "silva2022",
    autor: "Silva, E. G.; Castilho-Barros, L.; Henriques, M. B.",
    ano: "2022",
    titulo:
      "Economic feasibility of integrated multi-trophic aquaculture (mussel Perna perna, scallop Nodipecten nodosus and seaweed Kappaphycus alvarezii) in Southeast Brazil: A small-scale aquaculture farm model",
    per: "Aquaculture",
    vol: "v. 552, p. 738031",
    doi: "10.1016/j.aquaculture.2022.738031",
    nac: false,
    sis: [],
    tipo: ["Mitilicultura", "Pectinicultura", "Algicultura"],
    esp: [],
    ind: ["tir", "pb", "mb", "il"],
    rel: {
      pt: "Mexilhão e vieira com e sem alga em 0,4 ha. A TIR foi de 28% a 39% sem a alga e de 41% a 51% com ela; a mão de obra ficou perto de 60% do custo. Referência principal para moluscos e algas em escala familiar.",
      en: "Mussel and scallop with and without seaweed on 0.4 ha. IRR was 28% to 39% without seaweed and 41% to 51% with it; labour was close to 60% of cost. The main reference for family-scale molluscs and seaweed.",
      de: "Miesmuschel und Jakobsmuschel mit und ohne Alge auf 0,4 ha. IRR 28 % bis 39 % ohne und 41 % bis 51 % mit Alge; Arbeit rund 60 % der Kosten. Hauptreferenz für Muscheln und Algen im Familienmaßstab.",
    },
  },
  {
    id: "knowler2020",
    autor: "Knowler, D. et al.",
    ano: "2020",
    titulo: "The economics of Integrated Multi-Trophic Aquaculture: where are we now and where do we need to go?",
    per: "Reviews in Aquaculture",
    vol: "v. 12, n. 3, p. 1579-1594",
    doi: "10.1111/raq.12399",
    nac: false,
    sis: [],
    tipo: ["Piscicultura marinha", "Mitilicultura", "Pectinicultura", "Ostreicultura", "Algicultura"],
    esp: [],
    ind: [],
    rel: {
      pt: "Revisão da economia do cultivo multitrófico integrado. Aponta a falta de modelos que comparem sistemas de produção, o que apoia o uso da aba Comparar e a discussão de projetos com mais de uma espécie.",
      en: "Review of the economics of integrated multi-trophic aquaculture. It points to the lack of models comparing production systems, which supports the use of the Compare tab and the discussion of multi-species projects.",
      de: "Übersicht zur Ökonomie der integrierten multitrophen Aquakultur. Nennt den Mangel an Modellen zum Systemvergleich, was die Nutzung des Reiters Vergleichen und die Diskussion von Mehrartenprojekten stützt.",
    },
  },
  {
    id: "marques2018",
    autor: "Marques, H. L. A. et al.",
    ano: "2018",
    titulo: "Análise econômica do cultivo de vieiras no litoral norte do estado de São Paulo, Brasil",
    per: "Boletim do Instituto de Pesca",
    vol: "v. 44, n. 2, p. 97-122",
    doi: "10.20950/1678-2305.2018.290",
    nac: true,
    sis: [],
    tipo: ["Pectinicultura"],
    esp: [],
    ind: ["tir", "vpl"],
    rel: {
      pt: "Vieiras em 0,2 ha, ciclo de nove meses, com sobrevivência de 69% ou 81%. A TIR foi de 41% a 104% e o custo, de R$ 24 a R$ 29 por dúzia. Mostra o peso da sobrevivência e do preço da dúzia no resultado.",
      en: "Scallops on 0.2 ha, nine-month cycle, with survival of 69% or 81%. IRR was 41% to 104% and cost R$ 24 to R$ 29 per dozen. It shows the weight of survival and price per dozen on the result.",
      de: "Jakobsmuscheln auf 0,2 ha, neunmonatiger Zyklus, Überleben 69 % oder 81 %. IRR 41 % bis 104 %, Kosten R$ 24 bis R$ 29 je Dutzend. Zeigt den Einfluss von Überleben und Dutzendpreis.",
    },
  },
  {
    id: "reis2020",
    autor: "Reis, R. S. C. et al.",
    ano: "2020",
    titulo: "Análise econômica da ostreicultura em mesas flutuantes no litoral amazônico brasileiro",
    per: "Research, Society and Development",
    vol: "v. 9, n. 8, p. e654984766",
    doi: "10.33448/rsd-v9i8.4766",
    nac: true,
    sis: [],
    tipo: ["Ostreicultura"],
    esp: [],
    ind: ["custo"],
    rel: {
      pt: "Ostra nativa em mesas flutuantes no Pará, mortalidade de 30%. Engordar em um ano, e não em dois, reduz o COT de R$ 7,94 para R$ 4,86 por dúzia. Mostra o efeito da duração do ciclo no custo.",
      en: "Native oyster on floating tables in Pará, 30% mortality. Growing for one year instead of two cuts TOC from R$ 7.94 to R$ 4.86 per dozen. It shows the effect of cycle length on cost.",
      de: "Heimische Auster auf schwimmenden Tischen in Pará, 30 % Mortalität. Ein Jahr statt zwei Jahre Mast senkt die GBK von R$ 7,94 auf R$ 4,86 je Dutzend. Zeigt den Einfluss der Zyklusdauer auf die Kosten.",
    },
  },
  {
    id: "nogueira2020",
    autor: "Nogueira, M. C. F.; Henriques, M. B.",
    ano: "2020",
    titulo:
      "Large-scale versus family-sized system production: economic feasibility of cultivating Kappaphycus alvarezii along the southeastern coast of Brazil",
    per: "Journal of Applied Phycology",
    vol: "v. 32, n. 3, p. 1893-1905",
    doi: "10.1007/s10811-020-02107-2",
    nac: false,
    sis: [],
    tipo: ["Algicultura"],
    esp: [],
    ind: ["tir", "pb"],
    rel: {
      pt: "Alga Kappaphycus no Sudeste, vendida a US$ 120/t. Com 4 balsas a produção familiar não se paga; a partir de 11, a TIR vai de 38% a 88% e o retorno, de 14 a 31 meses. Define a escala mínima viável.",
      en: "Kappaphycus seaweed in Southeast Brazil, sold at US$ 120/t. With 4 rafts family production does not pay off; from 11 rafts, IRR ranges from 38% to 88% and payback from 14 to 31 months. It sets the minimum viable scale.",
      de: "Kappaphycus-Alge in Südostbrasilien, verkauft zu US$ 120/t. Mit 4 Flößen rechnet sich die Familienproduktion nicht; ab 11 liegt der IRR bei 38 % bis 88 %, die Amortisation bei 14 bis 31 Monaten. Bestimmt die Mindestgröße.",
    },
  },
  {
    id: "gelli2020",
    autor: "Gelli, V. C. et al.",
    ano: "2020",
    titulo:
      "Production of the Kappaphycus alvarezii extract as a leaf biofertilizer: technical and economic analysis for the north coast of São Paulo-Brazil",
    per: "Boletim do Instituto de Pesca",
    vol: "v. 46, n. 2, e568",
    doi: "10.20950/1678-2305.2020.46.2.568",
    nac: true,
    sis: [],
    tipo: ["Algicultura"],
    esp: [],
    ind: ["tir", "vpl"],
    rel: {
      pt: "Vender a alga fresca foi inviável; transformá-la em extrato para adubo foliar, a US$ 2,77, deu TIR de 39% e VPL de US$ 35 mil em dez anos. Mostra quando o beneficiamento muda o resultado do projeto.",
      en: "Selling fresh seaweed was not viable; turning it into a leaf-fertiliser extract at US$ 2.77 gave an IRR of 39% and an NPV of US$ 35 thousand over ten years. It shows when processing changes the project's result.",
      de: "Der Verkauf frischer Algen war unwirtschaftlich; als Blattdünger-Extrakt zu US$ 2,77 ergaben sich IRR 39 % und NPV US$ 35.000 in zehn Jahren. Zeigt, wann die Verarbeitung das Projektergebnis verändert.",
    },
  },
  {
    id: "valderrama2015",
    autor: "Valderrama, D. et al.",
    ano: "2015",
    titulo:
      "The Economics of Kappaphycus Seaweed Cultivation in Developing Countries: A Comparative Analysis of Farming Systems",
    per: "Aquaculture Economics & Management",
    vol: "v. 19, n. 2, p. 251-277",
    doi: "10.1080/13657305.2015.1024348",
    nac: false,
    sis: [],
    tipo: ["Algicultura"],
    esp: [],
    ind: ["custo", "lo"],
    rel: {
      pt: "Orçamentos de oito sistemas de cultivo de alga em seis países. A técnica é a mesma, mas o resultado muda muito com o preço ao produtor e a escala. Base internacional para comparar custo e margem de projetos de alga.",
      en: "Budgets for eight seaweed farming systems in six countries. The technique is the same, but results vary widely with farm price and scale. An international basis to compare cost and margin of seaweed projects.",
      de: "Budgets für acht Algenanbausysteme in sechs Ländern. Die Technik ist gleich, das Ergebnis schwankt aber stark mit Erzeugerpreis und Größe. Internationale Basis für Kosten- und Margenvergleiche.",
    },
  },
  {
    id: "sa2026",
    autor: "Sá, H. C. M. et al.",
    ano: "2026",
    titulo:
      "A Stochastic Framework for Economic Risk Assessment in Ornamental Aquaculture: Evidence from Betta splendens Production",
    per: "Fishes",
    vol: "v. 11, n. 9, p. 496",
    doi: "10.3390/fishes11090496",
    nac: false,
    sis: ["aquario"],
    tipo: ["Produção ornamental"],
    esp: [],
    ind: ["rbc", "risco"],
    rel: {
      pt: "Betta em três estufas, 162 mil peixes por ano, com base em 20 criações familiares. Custo de US$ 0,14 e venda a US$ 0,18 por peixe, e 98,5% de chance de lucro no Monte Carlo. Referência de risco para ornamentais.",
      en: "Betta in three greenhouses, 162 thousand fish per year, based on 20 family farms. Cost of US$ 0.14 and price of US$ 0.18 per fish, with a 98.5% chance of profit in Monte Carlo. A risk reference for ornamental fish.",
      de: "Betta in drei Gewächshäusern, 162.000 Fische pro Jahr, auf Basis von 20 Familienbetrieben. Kosten US$ 0,14, Verkauf US$ 0,18 je Fisch, 98,5 % Gewinnwahrscheinlichkeit im Monte Carlo. Risikoreferenz für Zierfische.",
    },
  },
  {
    id: "machado2022",
    autor: "Machado, B. K. V. et al.",
    ano: "2022",
    titulo:
      "Viabilidade econômica da produção de carpa Nishikigoi (Cyprinus carpio L.) para o mercado Pet brasileiro de peixes ornamentais",
    per: "Research, Society and Development",
    vol: "v. 11, n. 12, p. e08111233797",
    doi: "10.33448/rsd-v11i12.33797",
    nac: true,
    sis: ["viveiro"],
    tipo: ["Produção ornamental"],
    esp: [],
    ind: ["tir", "vpl", "pb", "rbc"],
    rel: {
      pt: "Carpa colorida em 3 ha na Grande São Paulo, com COE, COT e fluxo de dez anos. TIR de 10,4%, retorno em 7,2 anos e investimento de R$ 2,3 milhões. Mostra que ornamental em viveiro pode ter retorno lento.",
      en: "Koi carp on 3 ha in Greater São Paulo, with EOC, TOC and a ten-year cash flow. IRR of 10.4%, payback of 7.2 years and an investment of R$ 2.3 million. Ornamental fish in ponds can have a slow return.",
      de: "Koi auf 3 ha im Großraum São Paulo, mit EBK, GBK und zehnjährigem Zahlungsstrom. IRR 10,4 %, Amortisation 7,2 Jahre, Investition R$ 2,3 Mio. Zierfische in Teichen können sich langsam amortisieren.",
    },
  },
  {
    id: "ruizcampo2018",
    autor: "Ruiz Campo, S.; Zuniga-Jara, S.",
    ano: "2018",
    titulo: "Reviewing capital cost estimations in aquaculture",
    per: "Aquaculture Economics & Management",
    vol: "v. 22, n. 1, p. 72-93",
    doi: "10.1080/13657305.2017.1300839",
    nac: false,
    sis: [],
    tipo: [],
    esp: [],
    ind: ["tma"],
    geral: true,
    rel: {
      pt: "Revisão de 25 anos das taxas de desconto usadas em estudos de aquicultura: média de 10,6%, maior em algas e em países em desenvolvimento. Serve para justificar a TMA adotada na sua avaliação, qualquer que seja o sistema.",
      en: "A 25-year review of discount rates used in aquaculture studies: 10.6% on average, higher for seaweed and in developing countries. It helps justify the MAR adopted in your assessment, whatever the system.",
      de: "Übersicht über 25 Jahre Diskontsätze in Aquakulturstudien: im Mittel 10,6 %, höher bei Algen und in Entwicklungsländern. Hilft, die gewählte MAR zu begründen, unabhängig vom System.",
    },
  },
];

const relArtigo = (a) => {
  const L = CURLANG || "pt-BR";
  if (L.slice(0, 2) === "pt") return a.rel.pt;
  return L === "de" ? a.rel.de : L === "en-US" ? toUS(a.rel.en) : a.rel.en;
};
// Proximidade com a avaliação atual: tipo de produção, espécie (só há catálogo para água doce) e sistema.
const proximidade = (a, S) => {
  const doce = S.tipo === "Piscicultura de água doce";
  const tipo = a.tipo.includes(S.tipo);
  const esp = doce && a.esp.includes(S.zoo.especie || "tilapia");
  const sis = a.sis.includes(S.id);
  const motivos = [];
  if (sis) motivos.push(tr("mesmo sistema", "same system"));
  if (esp) motivos.push(tr("mesma espécie", "same species"));
  if (tipo && !esp) motivos.push(tr("mesmo tipo de produção", "same production type"));
  if (a.geral) motivos.push(tr("vale para qualquer sistema", "applies to any system"));
  return {
    pontos: (tipo ? 4 : 0) + (esp ? 3 : 0) + (sis ? 2 : 0) + (a.geral ? 1 : 0),
    perto: !!a.geral || (doce ? sis || esp : tipo),
    motivos,
  };
};

function App() {
  const [lang, setLang] = useState("pt-BR");
  CURLANG = lang;
  const TABS = [
    ["Sistema", tr("Sistema", "System")],
    ["Zootécnico", tr("Zootécnico", "Zootechnical")],
    ["Investimentos", tr("Investimentos", "Investments")],
    ["Custos", tr("Custos", "Costs")],
    ["Receita", tr("Receita", "Revenue")],
    ["Resultados", tr("Resultados", "Results")],
    ["Artigos", tr("Artigos", "Papers")],
    ["Comparar", tr("Comparar", "Compare")],
  ];
  const [cur, setCur] = useState("USD");
  const [tab, setTab] = useState("Sistema");
  const [notacao, setNotacao] = useState("slash");
  const [refs, setRefs] = useState(() => [
    {
      autor: "Castilho-Barros et al.",
      ano: "2020",
      titulo: "Economic feasibility of tilapia culture in southern Brazil: a small-scale farm model",
      fonte: "Aquaculture 515, 734551",
      doi: "10.1016/j.aquaculture.2019.734551",
    },
  ]);
  const [dolarData, setDolarData] = useState("2018-04-02");
  const [nomeAnalista, setNomeAnalista] = useState("");
  const [showReport, setShowReport] = useState(false);
  const [dolarInfo, setDolarInfo] = useState({
    fonte: tr("câmbio de referência (abr/2018)", "reference rate (Apr/2018)"),
    status: "",
  });
  const [systems, setSystems] = useState(() => Object.fromEntries(SYSTEM_LIST.map((s) => [s.id, clone(s)])));
  const [sist, setSist] = useState("viveiro");
  const [sensVar, setSensVar] = useState("fca");
  const [selInd, setSelInd] = useState(() => Object.fromEntries(IND_IDS.map((id) => [id, true])));
  const toggleInd = (id) => setSelInd((s) => ({ ...s, [id]: !s[id] }));
  const setAllInd = (val) => setSelInd(Object.fromEntries(IND_IDS.map((id) => [id, val])));
  const [sensLevels, setSensLevels] = useState([1.2, 1.4, 1.5, 1.6, 1.8]);
  const S = systems[sist];
  const cx = S.params.cambio;
  const M = useMemo(() => compute(S), [S]);
  const setS = (u) =>
    setSystems((all) => {
      const c = clone(all[sist]);
      u(c);
      return { ...all, [sist]: c };
    });
  const upd = (fn) => setS(fn);
  const changeSensVar = (k) => {
    setSensVar(k);
    const v = SENS_VARS.find((x) => x.key === k);
    setSensLevels(defaultLevels(v, S));
  };
  const switchSist = (id) => {
    setSist(id);
    const v = SENS_VARS.find((x) => x.key === sensVar);
    setSensLevels(defaultLevels(v, systems[id]));
  };
  const resetSist = () => setSystems((all) => ({ ...all, [sist]: clone(SYSTEMS[sist]) }));
  const buscarDolar = async () => {
    setDolarInfo({ fonte: "", status: tr("consultando o BCB…", "querying BCB…") });
    const r = await fetchDolarBCB(dolarData);
    if (r) {
      setS((c) => (c.params.cambio = +r.valor.toFixed(4)));
      setDolarInfo({ fonte: r.fonte, status: "ok" });
    } else setDolarInfo({ fonte: "", status: "erro" });
  };
  const sensResults = useMemo(() => {
    const v = SENS_VARS.find((x) => x.key === sensVar);
    return sensLevels
      .filter((x) => x !== "" && !isNaN(x))
      .map((lvl) => {
        const c = clone(S);
        if (v.set) v.set(c, +lvl);
        else setPath(c, v.path, +lvl);
        const m = compute(c);
        return {
          nivel: +lvl,
          vpl: m.vpl,
          vpla: m.vpla,
          tir: m.tir,
          tirm: m.tirm,
          pb: m.pb,
          rbc: m.rbc,
          lo: m.loOperacional,
          ebitda: m.ebitda,
        };
      });
  }, [S, sensVar, sensLevels]);
  return (
    <div style={{ background: t.bg, minHeight: "100vh", color: t.ink, fontFamily: t.fontB }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
        *{box-sizing:border-box}
        .num{border:1px solid ${t.line};background:${t.surfaceAlt};border-radius:7px;padding:7px 9px;font-family:${t.fontM};font-size:13px;color:${t.ink};width:100%;text-align:right;outline:none}
        .num:focus{border-color:${t.accent};background:#fff;box-shadow:0 0 0 3px rgba(20,184,166,.12)}
        .card{background:${t.surface};border:1px solid ${t.line};border-radius:12px}
        .btn{font-family:${t.fontD};font-weight:600;font-size:12.5px;border-radius:8px;padding:8px 13px;cursor:pointer;border:1px solid transparent}
        .lbl{font-size:12px;color:${t.muted}}
        .grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}
        .fieldcol{display:flex;flex-direction:column;gap:9px}
        .inv th,.inv td{padding:6px 5px;white-space:nowrap}.inv thead th{white-space:normal;letter-spacing:.02em}
        table{border-collapse:collapse;width:100%;font-family:${t.fontM};font-size:12px}
        th,td{text-align:right;padding:6px 9px;border-bottom:1px solid ${t.lineSoft}}
        th:first-child,td:first-child{text-align:left}
        thead th{color:${t.muted};font-family:${t.fontB};font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.04em}
        select{font-family:${t.fontB};font-size:13px;padding:7px 9px;border-radius:7px;border:1px solid ${t.line};background:#fff;color:${t.ink}}
        input[type=date]{font-family:${t.fontM};font-size:12.5px;padding:6px 8px;border-radius:7px;border:1px solid ${t.line};background:#fff;color:${t.ink}}
        .hsel{background:rgba(255,255,255,.10);color:#EAF3F1;border:1px solid rgba(255,255,255,.20)}.hsel option{color:#122E2B}
        .kpi{transition:.15s}.kpi:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(10,63,58,.07)}
        .rep h2{font-family:${t.fontD};font-size:15px;color:${t.brand};margin:18px 0 8px;padding-bottom:4px;border-bottom:2px solid ${t.line}}
        .rep p{font-size:12.5px;line-height:1.6;color:#233}
        .rep table{font-size:11.5px}.rep .cover{min-height:88vh;display:flex;flex-direction:column;justify-content:center}
        .print-header{display:none;position:fixed;top:0;left:0;right:0;align-items:center;gap:7px;padding:3px 0;font-family:${t.fontD};font-weight:600;font-size:10px;color:${t.brand}}
        @media print{
          @page{margin:2.4cm 2cm 1.8cm 3cm}
          body *{visibility:hidden !important}
          .report-area,.report-area *{visibility:visible !important}
          .report-area{position:absolute !important;left:0;top:0;width:100%}
          .no-print{display:none !important}
          .rep-page{break-after:page}
          .rep h2{break-after:avoid}
          .rep table,.rep .recharts-wrapper,.rep p,.rep-block{break-inside:avoid}
          .print-header{display:flex !important}
        }
      `}</style>
      <div
        style={{
          background: t.brandDeep,
          color: "#EAF3F1",
          padding: "12px 22px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          position: "sticky",
          top: 0,
          zIndex: 20,
          flexWrap: "wrap",
        }}
      >
        <Logo />
        <div style={{ lineHeight: 1.15 }}>
          <div style={{ fontFamily: t.fontD, fontWeight: 700, fontSize: 16 }}>AquaValis</div>
          <div style={{ fontSize: 11, color: "#8FB8B2", maxWidth: 360 }}>
            {tr(
              "Plataforma de avaliação da viabilidade econômico-financeira de projetos aquícolas",
              "Platform for economic-financial viability assessment of aquaculture projects",
            )}
          </div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <select
            className="hsel"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            style={{ padding: "6px 8px", borderRadius: 7 }}
          >
            {LANGS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.nome}
                {l.ativo ? "" : " ⧗"}
              </option>
            ))}
          </select>
          <div style={{ display: "flex", background: "rgba(255,255,255,.08)", borderRadius: 8, padding: 2 }}>
            {["USD", "BRL"].map((c) => (
              <button
                key={c}
                className="btn"
                onClick={() => setCur(c)}
                style={{
                  background: cur === c ? "transparent" : t.accent,
                  color: cur === c ? "#BFE3DE" : "#06302B",
                  padding: "5px 11px",
                }}
              >
                {c === "USD" ? "US$" : "R$"}
              </button>
            ))}
          </div>
          <button
            className="btn"
            onClick={resetSist}
            style={{ background: "transparent", color: "#BFE3DE", border: "1px solid rgba(255,255,255,.18)" }}
          >
            {tr("Restaurar base", "Reset")}
          </button>
        </div>
      </div>
      <div style={{ position: "sticky", top: 54, zIndex: 15, background: t.bg }}>
        <div
          style={{
            background: t.surface,
            borderBottom: `1px solid ${t.line}`,
            padding: "9px 22px",
            display: "flex",
            gap: 20,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="lbl">{tr("Data de conversão do dólar", "Dollar conversion date")}</span>
            <input type="date" value={dolarData} onChange={(e) => setDolarData(e.target.value)} />
            <button className="btn" onClick={buscarDolar} style={{ background: t.brand, color: "#fff" }}>
              {tr("Buscar (BCB)", "Fetch (BCB)")}
            </button>
            <span style={{ fontFamily: t.fontM, fontSize: 12.5, fontWeight: 600 }}>
              {"R$ "}
              {nBR(cx, 4)}/US$
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="lbl">{tr("Notação de unidades", "Unit notation")}</span>
            <div
              style={{
                display: "flex",
                background: t.surfaceAlt,
                borderRadius: 8,
                padding: 2,
                border: `1px solid ${t.line}`,
              }}
            >
              {[
                ["slash", unit("kg", "m³", "slash")],
                ["exp", unit("kg", "m³", "exp")],
              ].map(([k, l]) => (
                <button
                  key={k}
                  className="btn"
                  onClick={() => setNotacao(k)}
                  style={{
                    background: notacao === k ? t.brand : "transparent",
                    color: notacao === k ? "#fff" : t.muted,
                    padding: "4px 10px",
                  }}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div
            style={{
              fontSize: 11,
              color: dolarInfo.status === "erro" ? t.neg : t.faint,
              fontFamily: t.fontM,
              maxWidth: 340,
            }}
          >
            {dolarInfo.status === "erro"
              ? tr(
                  "Consulta bloqueada pelo navegador — informe a cotação manualmente na aba Sistema. No produto real a busca roda no servidor.",
                  "Request blocked by the browser — enter the rate manually in the System tab. In production this runs server-side.",
                )
              : dolarInfo.status === "consultando o BCB…" || dolarInfo.status === "querying BCB…"
                ? dolarInfo.status
                : dolarInfo.fonte
                  ? tr("Fonte: ", "Source: ") + trL(dolarInfo.fonte)
                  : ""}
          </div>
          <button
            className="btn"
            onClick={() => setShowReport(true)}
            style={{
              marginLeft: "auto",
              background: t.gold,
              color: "#fff",
              boxShadow: "0 2px 8px rgba(185,131,46,.35)",
            }}
          >
            {tr("Emitir relatório", "Generate report")}
          </button>
        </div>
        <div
          style={{
            display: "flex",
            gap: 4,
            padding: "10px 22px",
            flexWrap: "wrap",
            borderBottom: `1px solid ${t.line}`,
            boxShadow: "0 4px 10px -6px rgba(11,42,38,.18)",
          }}
        >
          {TABS.map(([id, lbl]) => (
            <button
              key={id}
              className="btn"
              onClick={() => setTab(id)}
              style={{
                background: tab === id ? t.brand : t.surface,
                color: tab === id ? "#fff" : t.muted,
                border: `1px solid ${tab === id ? t.brand : t.line}`,
              }}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>
      <div style={{ padding: 22, maxWidth: tab === "Investimentos" ? 1460 : 1180, margin: "0 auto" }}>
        {tab === "Sistema" && (
          <TabSistema
            S={S}
            M={M}
            upd={upd}
            sist={sist}
            switchSist={switchSist}
            notacao={notacao}
            dolarData={dolarData}
            cur={cur}
            cx={cx}
          />
        )}
        {tab === "Zootécnico" && <TabZoo S={S} M={M} upd={upd} notacao={notacao} cur={cur} cx={cx} />}
        {tab === "Investimentos" && <TabInvest S={S} M={M} cur={cur} cx={cx} upd={upd} notacao={notacao} />}
        {tab === "Custos" && <TabCustos S={S} M={M} cur={cur} cx={cx} upd={upd} notacao={notacao} />}
        {tab === "Receita" && <TabReceita S={S} M={M} cur={cur} cx={cx} upd={upd} notacao={notacao} />}
        {tab === "Resultados" && (
          <TabResultados
            S={S}
            upd={upd}
            dolarData={dolarData}
            M={M}
            cur={cur}
            cx={cx}
            selInd={selInd}
            toggleInd={toggleInd}
            setAllInd={setAllInd}
            sensVar={sensVar}
            sensLevels={sensLevels}
            setSensLevels={setSensLevels}
            changeSensVar={changeSensVar}
            sensResults={sensResults}
          />
        )}
        {tab === "Artigos" && <TabArtigos S={S} M={M} cur={cur} cx={cx} refs={refs} setRefs={setRefs} />}
        {tab === "Comparar" && <TabComparar cur={cur} cx={cx} />}
      </div>
      <div
        style={{
          padding: "16px 22px",
          borderTop: `1px solid ${t.line}`,
          fontSize: 11,
          color: t.faint,
          lineHeight: 1.55,
        }}
      >
        <div style={{ marginBottom: 6, color: t.muted }}>
          <b style={{ color: t.ink }}>{tr("Equipe técnica", "Technical team")}:</b>{" "}
          <a href="mailto:contato@aquavalis.example" style={{ color: t.brand }}>
            contato@aquavalis.example
          </a>
          {" · "}
          {tr("suporte e feedback", "support & feedback")}
        </div>
        {tr(
          "Privacidade (LGPD): esta plataforma segue os princípios de proteção de dados da Lei 13.709/2018. Os dados inseridos permanecem no seu navegador; nada é enviado a servidores nesta versão. Você pode limpar tudo em ‘Restaurar base’.",
          "Privacy (Brazilian LGPD): this platform follows the data-protection principles of Law 13.709/2018. Data stays in your browser; nothing is sent to servers in this version. You can clear everything with ‘Reset’.",
        )}
        {!ACTIVE_LANGS.has(lang) && (
          <span style={{ color: t.gold }}>
            {" · "}
            {tr(
              "Tradução deste idioma em andamento (exibindo PT-BR).",
              "Translation for this language is in progress (showing English).",
            )}
          </span>
        )}
      </div>
      {showReport && (
        <Report
          S={S}
          M={M}
          refs={refs}
          setRefs={setRefs}
          cur={cur}
          cx={cx}
          notacao={notacao}
          dolarData={dolarData}
          nomeAnalista={nomeAnalista}
          setNomeAnalista={setNomeAnalista}
          selInd={selInd}
          onClose={() => setShowReport(false)}
        />
      )}
    </div>
  );
}

function TabSistema({ S, M, upd, sist, switchSist, notacao, dolarData, cur, cx }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Card title={tr("Sistema de produção", "Production system")} icon="◆" note={statusLabel(S.status)}>
        <p style={{ fontSize: 12.5, color: t.muted, margin: "0 0 12px", lineHeight: 1.55 }}>
          {tr(
            "Escolha o sistema a avaliar. Cada sistema define a base de estocagem e o conjunto típico de investimentos e custos.",
            "Choose the system to assess. Each system sets the stocking basis and its typical investment and cost items.",
          )}
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 10 }}>
          {SYSTEM_LIST.map((s) => {
            const sel = s.id === sist;
            return (
              <button
                key={s.id}
                onClick={() => switchSist(s.id)}
                style={{
                  textAlign: "left",
                  cursor: "pointer",
                  borderRadius: 10,
                  padding: "11px 13px",
                  border: `1.5px solid ${sel ? t.brand : t.line}`,
                  background: sel ? "#EAF7F4" : t.surface,
                }}
              >
                <div style={{ fontFamily: t.fontD, fontWeight: 600, fontSize: 13.5, color: t.ink }}>{trL(s.nome)}</div>
                <div style={{ fontSize: 11, color: t.muted, marginTop: 2 }}>
                  {tr("base", "basis")} {s.unidade}
                  {" · "}
                  {statusLabel(s.status)}
                </div>
              </button>
            );
          })}
        </div>
      </Card>
      <div className="grid2" style={{ alignItems: "start" }}>
        <Card title={tr("Classificação e dimensionamento", "Classification and sizing")} icon="◆">
          <div className="fieldcol" style={{ marginBottom: 8 }}>
            <div>
              <div className="lbl" style={{ marginBottom: 4 }}>
                {tr("Tipo de produção", "Production type")}
              </div>
              <select value={S.tipo} onChange={(e) => upd((c) => (c.tipo = e.target.value))} style={{ width: "100%" }}>
                {TIPOS.map((tp) => (
                  <option key={tp} value={tp}>
                    {trL(tp)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <div className="lbl" style={{ marginBottom: 4 }}>
                {tr("Fase de cultivo", "Culture phase")}
              </div>
              <select value={S.fase} onChange={(e) => upd((c) => (c.fase = e.target.value))} style={{ width: "100%" }}>
                {FASES.map((f) => (
                  <option key={f} value={f}>
                    {trL(f)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {S.base === "area" ? (
            <div className="fieldcol">
              <Field
                label={tr("Número de", "Number of") + " " + (trL(S.unidadeNome) || tr("unidades", "units"))}
                v={S.zoo.nUnidades}
                on={(x) => upd((c) => (c.zoo.nUnidades = x))}
                step={1}
              />
              <Field
                label={tr("Área por unidade (ha)", "Area per unit (ha)")}
                v={S.zoo.areaPorUnidade}
                on={(x) => upd((c) => (c.zoo.areaPorUnidade = x))}
                step={0.5}
                d={2}
              />
              <Field
                label={tr("Densidade", "Density") + " (" + unit(tr("peixes", "fish"), "m²", notacao) + ")"}
                v={S.zoo.densidade}
                on={(x) => upd((c) => (c.zoo.densidade = x))}
                lever={true}
              />
            </div>
          ) : (
            <div className="fieldcol">
              <Field
                label={tr("Número de", "Number of") + " " + (trL(S.unidadeNome) || tr("unidades", "units"))}
                v={S.zoo.nUnidades}
                on={(x) => upd((c) => (c.zoo.nUnidades = x))}
                step={1}
              />
              <Field
                label={tr("Volume/unidade (m³)", "Volume/unit (m³)")}
                v={S.zoo.volUnidade}
                on={(x) => upd((c) => (c.zoo.volUnidade = x))}
                step={1}
              />
              <Field
                label={tr("Densidade", "Density") + " (" + unit(tr("peixes", "fish"), "m³", notacao) + ")"}
                v={S.zoo.densidade}
                on={(x) => upd((c) => (c.zoo.densidade = x))}
                lever={true}
              />
            </div>
          )}
          <Row
            label={tr("Base de estocagem total", "Total stocking basis")}
            value={nBR(M.baseTotal) + " " + S.unidade}
            last={true}
          />
        </Card>
        <Card title={tr("Parâmetros financeiros", "Financial parameters")} icon="◆">
          <div className="fieldcol">
            <Field
              label={tr("Horizonte (anos)", "Horizon (years)")}
              v={S.params.horizonte}
              on={(x) => upd((c) => (c.params.horizonte = x))}
              step={1}
            />
            <Field
              label={tr("Câmbio (R$/US$)", "Exchange (R$/US$)")}
              v={S.params.cambio}
              on={(x) => upd((c) => (c.params.cambio = x))}
              step={0.01}
              d={2}
            />
            <PctF
              label={tr("Reinvest./anualização", "Reinvest./annualization")}
              v={S.params.taxaReinv}
              on={(x) => upd((c) => (c.params.taxaReinv = x))}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}

function validarZoo(z) {
  const esp = ESPECIES_FW.find((e) => e.id === (z.especie || "tilapia")) || null;
  if (!esp) return { esp: null, flags: [] };
  const flags = [];
  const chk = (label, val, rng, un) => {
    if (val != null && !isNaN(val) && (val < rng[0] || val > rng[1]))
      flags.push({ label, val, lo: rng[0], hi: rng[1], un });
  };
  chk(tr("FCA", "FCR"), z.fca, esp.fca, "");
  chk(tr("Duração do ciclo", "Cycle length"), z.cicloDias, esp.ciclo, tr(" dias", " d"));
  chk(tr("Peso de abate", "Harvest weight"), z.pesoFinal, esp.peso, " kg");
  chk(tr("Mortalidade", "Mortality"), z.mortalidade, esp.mort, "%");
  return { esp, flags };
}

function TabZoo({ S, M, upd, notacao, cur, cx }) {
  const z = S.zoo;
  const val = validarZoo(z);
  return (
    <div>
      <div className="grid2" style={{ alignItems: "start" }}>
        <Card
          title={
            tr("Premissas de produção", "Production assumptions") + " (" + trL(S.fase || "Engorda").toLowerCase() + ")"
          }
          icon="◆"
        >
          <div style={{ marginBottom: 8 }}>
            <div className="lbl" style={{ marginBottom: 4 }}>
              {tr("Espécie (referência zootécnica)", "Species (zootechnical reference)")}
            </div>
            <select
              value={z.especie || "tilapia"}
              onChange={(e) => upd((c) => (c.zoo.especie = e.target.value))}
              style={{ width: "100%" }}
            >
              {ESPECIES_FW.map((e) => (
                <option key={e.id} value={e.id}>
                  {trL(e.nome)}
                  {" — "}
                  {e.sp}
                </option>
              ))}
            </select>
          </div>
          <div style={{ marginBottom: 8 }}>
            <div className="lbl" style={{ marginBottom: 4 }}>
              {tr("Escalonamento da produção", "Production staggering")}
            </div>
            <select
              value={z.escalonamento}
              onChange={(e) => upd((c) => (c.zoo.escalonamento = e.target.value))}
              style={{ width: "100%" }}
            >
              {ESCALON.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.label()}
                </option>
              ))}
            </select>
          </div>
          <div className="fieldcol">
            <Field
              label={tr("Densidade", "Density")}
              v={z.densidade}
              on={(x) => upd((c) => (c.zoo.densidade = x))}
              lever={true}
            />
            <Field
              label={tr("Mortalidade (%)", "Mortality (%)")}
              v={z.mortalidade}
              on={(x) => upd((c) => (c.zoo.mortalidade = x))}
              lever={true}
            />
            <Field
              label={tr("Peso inicial (kg)", "Initial weight (kg)")}
              v={z.pesoInicial}
              on={(x) => upd((c) => (c.zoo.pesoInicial = x))}
              step={1e-3}
              d={4}
            />
            <Field
              label={tr("Peso final (kg)", "Final weight (kg)")}
              v={z.pesoFinal}
              on={(x) => upd((c) => (c.zoo.pesoFinal = x))}
              step={0.05}
              d={2}
            />
            <Field
              label={tr("FCA", "FCR")}
              v={z.fca}
              on={(x) => upd((c) => (c.zoo.fca = x))}
              step={0.1}
              d={1}
              lever={true}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="lbl" style={{ flex: 1, minWidth: 0 }}>
                {tr("Ração calculada sobre", "Feed computed on")}
              </div>
              <select
                value={z.racaoBase === "final" ? "final" : "ganho"}
                onChange={(e) => upd((c) => (c.zoo.racaoBase = e.target.value))}
                style={{ width: 118, flexShrink: 0, padding: "7px 4px" }}
              >
                <option value="ganho">{tr("ganho de peso", "weight gain")}</option>
                <option value="final">{tr("biomassa final", "final biomass")}</option>
              </select>
            </div>
            <Field
              label={tr("Duração do ciclo (dias)", "Cycle duration (days)")}
              v={z.cicloDias}
              on={(x) => upd((c) => (c.zoo.cicloDias = x))}
              step={5}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="lbl" style={{ flex: 1, minWidth: 0 }}>
                {tr("Ciclos por ano", "Cycles per year")}
              </div>
              <select
                value={ciclosInformados(z) ? "informado" : "auto"}
                onChange={(e) =>
                  upd(
                    (c) =>
                      (c.zoo.ciclosAno =
                        e.target.value === "auto" ? null : Math.max(1, Math.floor(ciclosPossiveis(c.zoo)))),
                  )
                }
                style={{ width: 118, flexShrink: 0, padding: "7px 4px" }}
              >
                <option value="auto">{tr("automático", "automatic")}</option>
                <option value="informado">{tr("informado", "entered")}</option>
              </select>
            </div>
            {ciclosInformados(z) && (
              <Field
                label={tr("Nº de ciclos no ano", "Number of cycles in the year")}
                v={z.ciclosAno}
                on={(x) => upd((c) => (c.zoo.ciclosAno = x))}
                step={0.5}
              />
            )}
            {ciclosInformados(z) && z.ciclosAno > ciclosPossiveis(z) + 5e-3 && (
              <div style={{ fontSize: 11.5, color: "#9A6A16", lineHeight: 1.5 }}>
                {"⚠ "}
                {tr(
                  "Com essa duração cabem no ano, em cada unidade, no máximo",
                  "At this duration, each unit fits at most",
                )}{" "}
                {nBR(ciclosPossiveis(z), 2)} {tr("ciclos", "cycles")}.
              </div>
            )}
          </div>
          {val.esp && (
            <div
              style={{
                marginTop: 10,
                padding: "9px 11px",
                borderRadius: 8,
                border: `1px solid ${val.flags.length ? "#E7C27D" : t.line}`,
                background: val.flags.length ? "#FCF4E4" : t.surfaceAlt,
              }}
            >
              {val.flags.length === 0 ? (
                <div style={{ fontSize: 12, color: t.brand, fontWeight: 600 }}>
                  {"✓ "}
                  {tr("Parâmetros dentro das faixas típicas de", "Parameters within typical ranges for")}{" "}
                  {trL(val.esp.nome)}
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#9A6A16", marginBottom: 5 }}>
                    {"⚠ "}
                    {tr("Fora da faixa típica de", "Outside typical range for")} {trL(val.esp.nome)}:
                  </div>
                  {val.flags.map((f, i) => (
                    <div key={i} style={{ fontSize: 11.5, color: "#7A5410", lineHeight: 1.5 }}>
                      {"• "}
                      {f.label}
                      {": "}
                      {nBR(f.val, f.un === " kg" ? 2 : f.un === "" ? 1 : 0) + f.un}
                      {" — "}
                      {tr("típico", "typical")} {nBR(f.lo, f.un === " kg" ? 2 : f.un === "" ? 1 : 0)}–
                      {nBR(f.hi, f.un === " kg" ? 2 : f.un === "" ? 1 : 0) + f.un}
                    </div>
                  ))}
                </div>
              )}
              <div style={{ fontSize: 10.5, color: t.faint, marginTop: 6 }}>
                {tr("Referência", "Reference")}
                {": "}
                {val.esp.ref}
                {" · DOI "}
                {val.esp.doi}
              </div>
            </div>
          )}
          <div style={{ fontSize: 11, color: t.faint, marginTop: 8, lineHeight: 1.5 }}>
            {tr(
              "Ciclos por ano no modo automático = 365 ÷ dias do ciclo (valor fracionado), inclusive no povoamento único. No modo informado, o analista define quantos ciclos cabem no ano, por exemplo quando o inverno limita o cultivo. Produção, receita, ração, alevinos e insumos adicionais acompanham os ciclos; outros custos e depreciação são anuais; a mão de obra segue a opção escolhida na aba Custos. A relação crescimento × tempo (TGC/SGR) refina esse cálculo no próximo pacote.",
              "Cycles per year in automatic mode = 365 ÷ cycle days (fractional), including single stocking. In entered mode, the analyst sets how many cycles fit in the year, for instance when winter limits farming. Production, revenue, feed, fingerlings and extra inputs follow the cycles; other costs and depreciation are annual; labour follows the option chosen in the Costs tab. The growth × time relationship (TGC/SGR) refines it in the next package.",
            )}
          </div>
        </Card>
        <Card title={tr("Resultados derivados", "Derived results")} icon="◇">
          <Row
            label={
              ciclosInformados(z)
                ? tr("Ciclos por ano (informado)", "Cycles per year (entered)")
                : tr("Ciclos por ano (calculado)", "Cycles per year (computed)")
            }
            value={nBR(M.ciclosAno, 2)}
            strong={true}
          />
          <Row label={tr("Nº inicial de peixes", "Initial fish count")} value={nBR(M.nInicial)} />
          <Row label={tr("Sobrevivência", "Survival")} value={nBR(M.sobrev * 100, 0) + "%"} />
          <Row label={tr("Nº final de peixes", "Final fish count")} value={nBR(M.nFinal)} />
          <Row label={tr("Produção anual", "Annual production")} value={nBR(M.producao) + " kg"} strong={true} />
          <Row
            label={tr("Ração consumida", "Feed consumed")}
            value={nBR(M.racaoKg) + " " + unit("kg", tr("ano", "yr"), notacao)}
          />
          <Row
            label={tr("Produtividade", "Productivity") + " (" + unit("kg", S.unidade, notacao) + ")"}
            value={nBR(M.produtividade, 1)}
            last={true}
          />
        </Card>
      </div>
      <div style={{ marginTop: 12 }}>
        <Card
          title={tr("Programa alimentar (rações do ciclo)", "Feeding program (cycle feeds)")}
          icon="◆"
          note={unit(money(M.precoRacaoEf, cur, cx, 3), "kg", notacao) + " " + tr("(médio)", "(avg)")}
        >
          <table>
            <thead>
              <tr>
                <th>{tr("Ração", "Feed")}</th>
                <th>{tr("Preço", "Price")}</th>
                <th>{tr("Unidade", "Unit")}</th>
                <th>{tr("Uso no ciclo", "Cycle use")}</th>
                <th>{unit("R$", "kg", notacao)}</th>
                <th>{unit("US$", "kg", notacao)}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {(S.custo.racoes || []).map((r, i) => (
                <tr key={i}>
                  <td>
                    <select
                      value={r.cat}
                      onChange={(e) => upd((c) => (c.custo.racoes[i].cat = e.target.value))}
                      style={{ width: "100%", padding: "3px 4px", fontSize: 11.5 }}
                    >
                      <optgroup label={tr("Fareladas", "Mash")}>
                        {RACOES_CAT.farelada.map((n) => (
                          <option key={n} value={n}>
                            {trL(n)}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label={tr("Granuladas", "Pelleted")}>
                        {RACOES_CAT.granulada.map((n) => (
                          <option key={n} value={n}>
                            {trL(n)}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 4, justifyContent: "flex-end" }}>
                      <select
                        value={moedaDe(r, "preco")}
                        onChange={(e) =>
                          upd((c) => gravar(c.custo.racoes[i], "preco", c.custo.racoes[i].preco, e.target.value))
                        }
                        title={tr("moeda do preço digitado", "currency of the price entered")}
                        style={{ padding: "3px 4px", fontSize: 11 }}
                      >
                        <option value="BRL">R$</option>
                        <option value="USD">US$</option>
                      </select>
                      <input
                        className="num"
                        style={{ width: 84, padding: "3px 6px" }}
                        type="number"
                        min={0}
                        step="any"
                        value={curto(r.preco)}
                        onChange={(e) => upd((c) => (c.custo.racoes[i].preco = +e.target.value))}
                      />
                    </div>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 4, justifyContent: "flex-end", alignItems: "center" }}>
                      <select
                        value={embalagem(r).id}
                        onChange={(e) => upd((c) => (c.custo.racoes[i].unidade = e.target.value))}
                        style={{ padding: "3px 4px", fontSize: 11 }}
                      >
                        {EMBALAGENS.map((em) => (
                          <option key={em.id} value={em.id}>
                            {em.label()}
                          </option>
                        ))}
                      </select>
                      {embalagem(r).kg == null && (
                        <React.Fragment>
                          <input
                            className="num"
                            style={{ width: 58, padding: "3px 6px", borderColor: semPeso(r) ? t.neg : t.line }}
                            type="number"
                            min={0}
                            step="any"
                            value={r.kgUn == null ? "" : r.kgUn}
                            onChange={(e) =>
                              upd((c) => (c.custo.racoes[i].kgUn = e.target.value === "" ? null : +e.target.value))
                            }
                            title={tr("peso de uma unidade, em kg", "weight of one unit, in kg")}
                          />
                          <span style={{ fontSize: 10.5, color: semPeso(r) ? t.neg : t.faint }}>
                            {unit("kg", tr("un.", "ea."), notacao)}
                          </span>
                        </React.Fragment>
                      )}
                    </div>
                    {semPeso(r) && (
                      <div style={{ fontSize: 10, color: t.neg, marginTop: 2 }}>
                        {tr(
                          "informe o peso; até lá, conta como 1 kg",
                          "enter the weight; until then it counts as 1 kg",
                        )}
                      </div>
                    )}
                  </td>
                  <td>
                    <div style={{ position: "relative", width: 66 }}>
                      <input
                        className="num"
                        style={{ width: 66, padding: "3px 18px 3px 6px" }}
                        type="number"
                        value={r.share}
                        onChange={(e) => upd((c) => (c.custo.racoes[i].share = +e.target.value))}
                      />
                      <span style={{ position: "absolute", right: 6, top: 5, fontSize: 10, color: t.faint }}>%</span>
                    </div>
                  </td>
                  <td>{nBR(precoRacaoKg(r, cx) * cx, 3)}</td>
                  <td>{nBR(precoRacaoKg(r, cx), 3)}</td>
                  <td>
                    <button onClick={() => upd((c) => c.custo.racoes.splice(i, 1))} style={rmBtn}>
                      ×
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 10, flexWrap: "wrap" }}>
            <button
              className="btn"
              onClick={() =>
                upd((c) => {
                  c.custo.racoes = c.custo.racoes || [];
                  c.custo.racoes.push({
                    cat: "Granulada 4 mm",
                    preco: cur === "BRL" ? +(0.5 * cx).toFixed(2) : 0.5,
                    moedas: { preco: cur },
                    unidade: "kg",
                    share: 0,
                  });
                })
              }
              style={{ background: t.brand, color: "#fff" }}
            >
              {"+ "}
              {tr("Adicionar ração", "Add feed")}
            </button>
            <span style={{ marginLeft: "auto", fontFamily: t.fontM, fontSize: 13, fontWeight: 600 }}>
              {tr("Preço médio ponderado", "Weighted avg price")}
              {": "}
              {unit(money(M.precoRacaoEf, cur, cx, 3), "kg", notacao)}
              {" · "}
              {tr("custo de ração", "feed cost")} {unit(money(M.cRacao, cur, cx), tr("ano", "yr"), notacao)}
            </span>
          </div>
          <div style={{ fontSize: 11, color: t.faint, marginTop: 8, lineHeight: 1.5 }}>
            {tr(
              "Escolha a moeda e a unidade em que o preço foi cotado (kg, saca ou outra embalagem); a plataforma converte tudo para preço por kg. Trocar a moeda ou a unidade não altera o número digitado, só a forma de interpretá-lo. Em ‘Unidade’ e ‘Outra unidade’, informe quantos kg ela tem. ‘Uso no ciclo’ é a participação de cada ração no consumo total (ponderação). O custo total decorre do FCA e da produção. Muitas produções usam mais de uma ração ao longo do ciclo; adicione quantas forem necessárias.",
              "Choose the currency and the unit in which the price was quoted (kg, sack or other packaging); the platform converts everything to price per kg. Changing the currency or the unit does not change the number entered, only how it is read. For ‘Unit’ and ‘Other unit’, enter how many kg it holds. ‘Cycle use’ is each feed’s share of total consumption (weighting). Total cost derives from FCR and production. Many operations use more than one feed across the cycle; add as many as needed.",
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

function TabInvest({ S, M, cur, cx, upd, notacao }) {
  const total = M.investTotal || 1;
  const nUn = S.zoo.nUnidades || 1;
  const ivEff = (it) => invTotal(it, nUn, cx);
  const depTotal = S.invest.reduce((a, it) => a + (it.vida > 0 ? ivEff(it) / it.vida : 0), 0);
  const proInc = !!(S.proLabore && S.proLabore.incluir);
  const proShare = proInc ? (M.proLab / total) * 100 : 0;
  const maxShare = Math.max(1e-4, proShare, ...S.invest.map((it) => (ivEff(it) / total) * 100));
  const withIdx = S.invest.map((it, i) => ({ it, i }));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Card title={tr("Investimento inicial", "Initial investment")} icon="◆" note={money(M.investTotal, cur, cx)}>
        <div style={{ overflowX: "auto" }}>
          <table className="inv">
            <thead>
              <tr>
                <th style={{ width: "24%", minWidth: 250 }}>{tr("Item", "Item")}</th>
                <th>{tr("Quantidade", "Quantity")}</th>
                <th>{tr("Unidade", "Unit")}</th>
                <th style={{ textAlign: "center" }}>{tr("× unid.", "× units")}</th>
                <th>{tr("Valor unitário", "Unit value")} (R$)</th>
                <th>{tr("Unit value", "Unit value")} (US$)</th>
                <th>{tr("Valor total", "Total value")} (R$)</th>
                <th>{tr("Total value", "Total value")} (US$)</th>
                <th>
                  {tr("Vida útil", "Useful life")} ({tr("anos", "yrs")})
                </th>
                <th>
                  {tr("Depreciação", "Depreciation")} ({unit("R$", tr("ano", "yr"), notacao)})
                </th>
                <th>
                  {tr("Depreciation", "Depreciation")} ({unit("US$", tr("ano", "yr"), notacao)})
                </th>
                <th>%</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {CATEGORIAS.map(([cid, clabel]) => {
                const grp = withIdx.filter(({ it }) => (it.classe || "buro") === cid);
                if (!grp.length) return null;
                return (
                  <React.Fragment key={cid}>
                    <tr>
                      <td
                        colSpan={13}
                        style={{
                          background: t.surfaceAlt,
                          fontFamily: t.fontD,
                          fontWeight: 600,
                          fontSize: 11,
                          color: t.brand,
                          padding: "6px 9px",
                          textTransform: "uppercase",
                          letterSpacing: ".04em",
                        }}
                      >
                        {clabel()}
                      </td>
                    </tr>
                    {grp.map(({ it, i }) => {
                      const tot = ivEff(it);
                      const dep = it.vida > 0 ? tot / it.vida : null;
                      return (
                        <tr key={i}>
                          <td>
                            <input
                              className="num"
                              style={{ textAlign: "left", fontFamily: t.fontB, width: "100%" }}
                              value={trL(it.nome)}
                              onChange={(e) => upd((c) => (c.invest[i].nome = e.target.value))}
                            />
                          </td>
                          <td>
                            <input
                              className="num"
                              style={{ width: 66, padding: "3px 6px" }}
                              type="number"
                              min={0}
                              step="any"
                              value={invQtd(it)}
                              onChange={(e) => upd((c) => (c.invest[i].qtd = +e.target.value))}
                              title={tr("quantidade necessária do item", "quantity of the item required")}
                            />
                          </td>
                          <td>
                            <select
                              value={it.un || "un"}
                              onChange={(e) => upd((c) => (c.invest[i].un = e.target.value))}
                              style={{
                                padding: "3px 4px",
                                fontSize: 11,
                                width: 104,
                                display: "block",
                                marginLeft: "auto",
                              }}
                            >
                              {UNIDADES_ITEM.map((u) => (
                                <option key={u.id} value={u.id}>
                                  {u.label()}
                                </option>
                              ))}
                            </select>
                            {it.un === "outra" && (
                              <input
                                className="num"
                                style={{
                                  width: 104,
                                  padding: "3px 6px",
                                  margin: "3px 0 0 auto",
                                  textAlign: "left",
                                  display: "block",
                                }}
                                placeholder={tr("qual?", "which?")}
                                value={it.unNome || ""}
                                onChange={(e) => upd((c) => (c.invest[i].unNome = e.target.value))}
                              />
                            )}
                          </td>
                          <td style={{ textAlign: "center" }}>
                            <input
                              type="checkbox"
                              checked={!!it.porUnidade}
                              onChange={(e) => upd((c) => (c.invest[i].porUnidade = e.target.checked))}
                              title={tr("multiplicar pelo nº de unidades", "multiply by number of units")}
                            />
                            {it.porUnidade ? (
                              <div style={{ fontSize: 9, color: t.faint, fontFamily: t.fontM }}>×{nBR(nUn)}</div>
                            ) : null}
                          </td>
                          {["BRL", "USD"].map((m) => (
                            <td key={m}>
                              <input
                                className="num"
                                style={{
                                  width: 96,
                                  padding: "3px 6px",
                                  color: moedaDe(it, "v") === m ? t.ink : t.faint,
                                }}
                                type="number"
                                min={0}
                                step="any"
                                value={m === moedaDe(it, "v") ? curto(it.v) : cent(naMoeda(it, "v", m, cx))}
                                onChange={(e) => upd((c) => gravar(c.invest[i], "v", +e.target.value, m))}
                                title={
                                  moedaDe(it, "v") === m
                                    ? tr("valor digitado", "value entered")
                                    : tr("calculado pela cotação", "computed from the exchange rate")
                                }
                              />
                            </td>
                          ))}
                          <td style={{ fontWeight: 600 }}>{nBR(tot * cx, 2)}</td>
                          <td style={{ fontWeight: 600 }}>{nBR(tot, 2)}</td>
                          <td>
                            <input
                              className="num"
                              style={{ width: 50, padding: "3px 6px" }}
                              type="number"
                              min={0}
                              value={it.vida}
                              onChange={(e) => upd((c) => (c.invest[i].vida = +e.target.value))}
                            />
                          </td>
                          <td>{dep == null ? "—" : nBR(dep * cx, 2)}</td>
                          <td>{dep == null ? "—" : nBR(dep, 2)}</td>
                          <td>
                            <Pct share={(tot / total) * 100} maxShare={maxShare} />
                          </td>
                          <td>
                            <button onClick={() => upd((c) => c.invest.splice(i, 1))} style={rmBtn}>
                              ×
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </React.Fragment>
                );
              })}
              {proInc && (
                <tr>
                  <td style={{ fontFamily: t.fontB, fontSize: 12 }}>
                    {tr("Pró-labore do analista", "Analyst owner's draw")}
                  </td>
                  <td>1</td>
                  <td>{tr("Serviço", "Service")}</td>
                  <td />
                  {["BRL", "USD"].map((m) => (
                    <td key={m}>
                      <input
                        className="num"
                        style={{
                          width: 96,
                          padding: "3px 6px",
                          color: moedaDe(S.proLabore, "valor") === m ? t.ink : t.faint,
                        }}
                        type="number"
                        min={0}
                        step="any"
                        value={
                          m === moedaDe(S.proLabore, "valor")
                            ? S.proLabore.valor
                            : cent(naMoeda(S.proLabore, "valor", m, cx))
                        }
                        onChange={(e) => upd((c) => gravar(c.proLabore, "valor", +e.target.value, m))}
                      />
                    </td>
                  ))}
                  <td style={{ fontWeight: 600 }}>{nBR(M.proLab * cx, 2)}</td>
                  <td style={{ fontWeight: 600 }}>{nBR(M.proLab, 2)}</td>
                  <td>—</td>
                  <td>—</td>
                  <td>—</td>
                  <td>
                    <Pct share={proShare} maxShare={maxShare} />
                  </td>
                  <td />
                </tr>
              )}
              <tr style={{ fontWeight: 700, background: t.surfaceAlt }}>
                <td style={{ fontFamily: t.fontB }}>{tr("Total", "Total")}</td>
                <td colSpan={5} />
                <td>{nBR(M.investTotal * cx, 2)}</td>
                <td>{nBR(M.investTotal, 2)}</td>
                <td />
                <td>{nBR(depTotal * cx, 2)}</td>
                <td>{nBR(depTotal, 2)}</td>
                <td colSpan={2} />
              </tr>
            </tbody>
          </table>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 10, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, color: t.muted }}>{tr("Adicionar em:", "Add to:")}</span>
          {CATEGORIAS.map(([cid, clabel]) => (
            <button
              key={cid}
              className="btn"
              onClick={() =>
                upd((c) =>
                  c.invest.push({
                    nome: tr("Novo item", "New item"),
                    qtd: 1,
                    un: "un",
                    v: 0,
                    moedas: { v: cur },
                    vida: cid === "equip" ? 10 : cid === "civil" ? 20 : 0,
                    classe: cid,
                  }),
                )
              }
              style={{ background: t.surface, color: t.brand, border: `1px solid ${t.line}`, fontSize: 11 }}
            >
              {"+ "}
              {clabel()}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 14, alignItems: "center", marginTop: 10, flexWrap: "wrap" }}>
          <label
            style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: t.muted, cursor: "pointer" }}
          >
            <input
              type="checkbox"
              checked={proInc}
              onChange={(e) => upd((c) => (c.proLabore.incluir = e.target.checked))}
            />
            {tr("Incluir pró-labore do analista", "Include analyst owner's draw")}
          </label>
          <span style={{ marginLeft: "auto", fontFamily: t.fontM, fontSize: 13, fontWeight: 600 }}>
            {tr("Total", "Total")}
            {": "}
            {money(M.investTotal, cur, cx)}
            {" · "}
            {tr("deprec. equip.", "equip. deprec.")} {unit(money(M.depEquip, cur, cx), tr("ano", "yr"), notacao)}
            {" · "}
            {tr("deprec. civil", "civil deprec.")} {unit(money(M.depCivil, cur, cx), tr("ano", "yr"), notacao)}
          </span>
        </div>
        <div style={{ fontSize: 11, color: t.faint, marginTop: 8 }}>
          {tr(
            "Valor total = quantidade × valor unitário. Digite o valor unitário em R$ ou em US$: o outro é calculado pela cotação, e o digitado fica fixo quando a cotação muda. Depreciação = valor total ÷ vida útil (vida útil 0 = não deprecia). Marcar ‘× unid.’ multiplica também pelo número de unidades de produção (a quantidade passa a valer por unidade). Gradiente na coluna %: verde = menor participação, vermelho = maior.",
            "Total value = quantity × unit value. Enter the unit value in R$ or US$: the other is computed from the exchange rate, and the one entered stays fixed when the rate changes. Depreciation = total value ÷ useful life (useful life 0 = not depreciated). Ticking ‘× units’ also multiplies by the number of production units (the quantity then applies per unit). % gradient: green = smallest share, red = largest.",
          )}
        </div>
      </Card>
      <Card
        title={tr("Financiamento (crédito rural)", "Financing (rural credit)")}
        icon="◆"
        note={S.fin && S.fin.ativo ? money(M.loan, cur, cx) : tr("sem financiamento", "unfinanced")}
      >
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 12.5,
            color: t.muted,
            cursor: "pointer",
            marginBottom: 8,
          }}
        >
          <input
            type="checkbox"
            checked={!!(S.fin && S.fin.ativo)}
            onChange={(e) =>
              upd((c) => {
                if (!c.fin) c.fin = { ...FIN_CFG };
                c.fin.ativo = e.target.checked;
              })
            }
          />
          {tr("Incluir financiamento do investimento", "Include investment financing")}
        </label>
        {S.fin && S.fin.ativo && (
          <div>
            <div className="fieldcol">
              <PctF
                label={tr("% financiado do investimento", "% of investment financed")}
                v={S.fin.pctFin}
                on={(x) => upd((c) => (c.fin.pctFin = x))}
              />
              <PctF
                label={tr("Taxa de juros (a.a.)", "Interest rate (p.a.)")}
                v={S.fin.taxaJuros}
                on={(x) => upd((c) => (c.fin.taxaJuros = x))}
              />
              <Field
                label={tr("Carência (anos)", "Grace (years)")}
                v={S.fin.carencia}
                on={(x) => upd((c) => (c.fin.carencia = x))}
                step={1}
              />
              <Field
                label={tr("Prazo de amortização (anos)", "Amortization term (years)")}
                v={S.fin.prazo}
                on={(x) => upd((c) => (c.fin.prazo = x))}
                step={1}
              />
            </div>
            <div style={{ marginTop: 6 }}>
              <div className="lbl" style={{ marginBottom: 4 }}>
                {tr("Sistema de amortização", "Amortization system")}
              </div>
              <select
                value={S.fin.sistema}
                onChange={(e) => upd((c) => (c.fin.sistema = e.target.value))}
                style={{ width: "100%" }}
              >
                <option value="sac">
                  {"SAC — "}
                  {tr("amortização constante", "constant amortization")}
                </option>
                <option value="price">
                  {"Price — "}
                  {tr("parcela constante", "constant payment")}
                </option>
              </select>
            </div>
            <Row label={tr("Valor financiado", "Loan amount")} value={money(M.loan, cur, cx)} />
            <Row
              label={tr("Capital próprio (ano 0)", "Equity (year 0)")}
              value={money(M.investTotal - M.loan, cur, cx)}
            />
            <Row
              label={tr("VPL do capital próprio", "Equity NPV")}
              value={M.vplEquity != null ? money(M.vplEquity, cur, cx) : "—"}
            />
            <Row label={tr("TIR do capital próprio", "Equity IRR")} value={pctTIR(M.tirEquity)} />
            <Row
              label={tr("DSCR (mín. · médio)", "DSCR (min · avg)")}
              value={M.dscrMin != null ? nBR(M.dscrMin, 2) + " · " + nBR(M.dscrMed, 2) : "—"}
              strong={true}
              last={true}
            />
            <div style={{ fontSize: 11, color: t.faint, marginTop: 8, lineHeight: 1.5 }}>
              {tr(
                "Durante a carência paga-se só juros. DSCR = fluxo do projeto ÷ serviço da dívida; bancos costumam exigir DSCR ≥ 1,2–1,3.",
                "During grace only interest is paid. DSCR = project cash flow ÷ debt service; banks usually require DSCR ≥ 1.2–1.3.",
              )}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

function TabCustos({ S, M, cur, cx, upd, notacao }) {
  const cust = S.custeio || CUSTEIO_CFG;
  const cu = S.custo;
  const ra = S.regimeArea || { tipo: "propria" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="grid2" style={{ alignItems: "start" }}>
        <Card title={tr("Insumos", "Inputs")} icon="◆">
          <div className="fieldcol">
            <MoneyF
              label={
                tr("Preço do alevino", "Fingerling price") + " (" + unit(csym(cur), tr("un.", "ea."), notacao) + ")"
              }
              obj={cu}
              k="precoAlevino"
              cur={cur}
              cx={cx}
              on={(x) => upd((c) => gravar(c.custo, "precoAlevino", x, cur))}
              step={0.01}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="lbl" style={{ flex: 1, minWidth: 0 }}>
                {tr("Preço médio da ração", "Avg feed price") + " (" + unit(csym(cur), "kg", notacao) + ")"}
              </div>
              <div
                className="num"
                style={{
                  width: 210,
                  flexShrink: 0,
                  background: t.surfaceAlt,
                  cursor: "default",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>{money(M.precoRacaoEf, cur, cx, 3)}</span>
                <span style={{ fontSize: 9, color: t.faint }}>{tr("edite no Zootécnico", "edit in Zootechnical")}</span>
              </div>
            </div>
          </div>
          <Row label={tr("Custo de alevinos", "Fingerling cost")} value={money(M.cAlevinos, cur, cx)} />
          <Row label={tr("Custo de ração", "Feed cost")} value={money(M.cRacao, cur, cx)} strong={true} />
          <div style={{ borderTop: `1px solid ${t.line}`, marginTop: 10, paddingTop: 8 }}>
            <div className="lbl" style={{ marginBottom: 6 }}>
              {tr("Insumos adicionais", "Extra inputs")}
            </div>
            {(cu.insumos || []).map((o, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 62px 84px 24px",
                  gap: 6,
                  alignItems: "center",
                  marginBottom: 6,
                }}
              >
                <input
                  className="num"
                  style={{ textAlign: "left", fontFamily: t.fontB }}
                  placeholder={tr("Insumo", "Input")}
                  value={trL(o.nome)}
                  onChange={(e) => upd((c) => (c.custo.insumos[i].nome = e.target.value))}
                />
                <input
                  className="num"
                  style={{ textAlign: "left" }}
                  placeholder={tr("un.", "unit")}
                  value={o.unidade}
                  onChange={(e) => upd((c) => (c.custo.insumos[i].unidade = e.target.value))}
                />
                <input
                  className="num"
                  type="number"
                  value={naMoeda(o, "v", cur, cx)}
                  onChange={(e) => upd((c) => gravar(c.custo.insumos[i], "v", +e.target.value, cur))}
                />
                <button onClick={() => upd((c) => c.custo.insumos.splice(i, 1))} style={rmBtn}>
                  ×
                </button>
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 4, flexWrap: "wrap" }}>
              <button
                className="btn"
                onClick={() =>
                  upd((c) => {
                    if (!c.custo.insumos) c.custo.insumos = [];
                    c.custo.insumos.push({ nome: tr("Novo insumo", "New input"), unidade: "kg", v: 0 });
                  })
                }
                style={{ background: t.brand, color: "#fff" }}
              >
                {"+ "}
                {tr("Adicionar insumo", "Add input")}
              </button>
              <span style={{ fontSize: 11, color: t.faint }}>
                {tr("nome · unidade · custo no ciclo", "name · unit · cycle cost")}
                {" ("}
                {csym(cur)})
              </span>
            </div>
            <Row
              label={tr("Total de insumos adicionais por ciclo", "Extra inputs total per cycle")}
              value={money(M.cInsumosCiclo, cur, cx)}
            />
            <Row
              label={
                tr("Total por ano", "Total per year") +
                " (× " +
                nBR(M.ciclosAno, 2) +
                " " +
                tr("ciclos", "cycles") +
                ")"
              }
              value={money(M.cInsumos, cur, cx)}
              strong={true}
              last={true}
            />
          </div>
        </Card>
        <Card title={tr("Mão de obra", "Labour")} icon="◆" note={money(M.cMOfixos + M.cMOtemp, cur, cx)}>
          <div
            style={{
              fontSize: 11,
              color: t.faint,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: ".05em",
              margin: "2px 0 6px",
            }}
          >
            {tr("Contrato fixo", "Permanent")}
          </div>
          <div className="fieldcol">
            <Field
              label={tr("Nº de funcionários fixos", "Fixed staff count")}
              v={cu.moFixosN}
              on={(x) => upd((c) => (c.custo.moFixosN = x))}
              step={1}
              lever={true}
            />
            <MoneyF
              label={tr("Pagamento/mês", "Payment/month") + " (" + csym(cur) + ")"}
              obj={cu}
              k="moFixosSalario"
              cur={cur}
              cx={cx}
              on={(x) => upd((c) => gravar(c.custo, "moFixosSalario", x, cur))}
              step={10}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="lbl" style={{ flex: 1, minWidth: 0 }}>
                {tr("Salários pagos", "Salaries paid")}
              </div>
              <select
                value={fixosPorCiclo(cu) ? "ciclo" : "ano"}
                onChange={(e) =>
                  upd((c) => {
                    c.custo.moFixosPor = e.target.value;
                    if (c.custo.moFixosSalariosCiclo == null)
                      c.custo.moFixosSalariosCiclo = +(SALARIOS_ANO / (ciclosPorAno(c.zoo) || 1)).toFixed(2);
                  })
                }
                style={{ width: 118, flexShrink: 0, padding: "7px 4px" }}
              >
                <option value="ano">{tr("ano inteiro", "whole year")}</option>
                <option value="ciclo">{tr("por ciclo", "per cycle")}</option>
              </select>
            </div>
            {fixosPorCiclo(cu) && (
              <Field
                label={tr("Nº de salários por ciclo", "Salaries per cycle")}
                v={+(+cu.moFixosSalariosCiclo || 0).toFixed(2)}
                on={(x) => upd((c) => (c.custo.moFixosSalariosCiclo = x))}
                step={0.5}
              />
            )}
            <PctF
              label={tr("Encargos sociais (CLT)", "Social charges (CLT)")}
              v={cu.moFixosEncargos}
              on={(x) => upd((c) => (c.custo.moFixosEncargos = x))}
            />
          </div>
          <Row
            label={tr("Custo anual dos fixos, sem encargos", "Annual cost of fixed staff, before charges")}
            value={money(M.cMOfixos, cur, cx)}
            last={true}
          />
          <div style={{ fontSize: 11, color: t.faint, lineHeight: 1.5 }}>
            {tr(
              "Ano inteiro = 13,33 salários (12 meses + 13º + 1/3 de férias). Por ciclo = nº de salários por ciclo × ciclos por ano.",
              "Whole year = 13.33 salaries (12 months + 13th salary + 1/3 holiday bonus). Per cycle = salaries per cycle × cycles per year.",
            )}
          </div>
          <div
            style={{
              fontSize: 11,
              color: t.faint,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: ".05em",
              margin: "10px 0 6px",
            }}
          >
            {tr("Temporário", "Temporary")}
          </div>
          <div className="fieldcol">
            <Field
              label={tr("Nº de funcionários temporários", "Temporary staff count")}
              v={cu.moTempN}
              on={(x) => upd((c) => (c.custo.moTempN = x))}
              step={1}
              lever={true}
            />
            <MoneyF
              label={tr("Valor da diária", "Daily rate") + " (" + csym(cur) + ")"}
              obj={cu}
              k="moTempCusto"
              cur={cur}
              cx={cx}
              on={(x) => upd((c) => gravar(c.custo, "moTempCusto", x, cur))}
              step={10}
            />
            <Field
              label={tr("Total de diárias", "Total daily shifts")}
              v={cu.moTempPeriodos}
              on={(x) => upd((c) => (c.custo.moTempPeriodos = x))}
              step={1}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="lbl" style={{ flex: 1, minWidth: 0 }}>
                {tr("As diárias são contadas", "Daily shifts are counted")}
              </div>
              <select
                value={diariasPor(cu).id}
                onChange={(e) => upd((c) => (c.custo.moTempPor = e.target.value))}
                style={{ width: 118, flexShrink: 0, padding: "7px 4px" }}
              >
                {DIARIAS_POR.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label()}
                  </option>
                ))}
              </select>
            </div>
            {diariasPor(cu).id === "outro" && (
              <Field
                label={tr("Quantas vezes por ano esse período se repete", "How many times a year that period repeats")}
                v={cu.moTempVezes || 0}
                on={(x) => upd((c) => (c.custo.moTempVezes = x))}
                step={1}
              />
            )}
          </div>
          <Row
            label={tr("Custo anual dos temporários", "Annual cost of temporary staff")}
            value={money(M.cMOtemp, cur, cx)}
            last={true}
          />
          <div style={{ fontSize: 11, color: t.faint, lineHeight: 1.5 }}>
            {tr(
              "Nº de temporários × valor da diária × total de diárias de cada um × repetições no ano (semana = 52, mês = 12, ciclo = ciclos por ano).",
              "Temporary staff × daily rate × total daily shifts of each one × repetitions in the year (week = 52, month = 12, cycle = cycles per year).",
            )}
          </div>
        </Card>
      </div>
      <Card title={tr("Outros custos operacionais", "Other operating costs")} icon="◆">
        {cu.outros.map((o, i) => {
          const base = M.coe || 1;
          const maxShare = Math.max(1e-4, ...cu.outros.map((x) => (emUSD(x, "v", cx) / base) * 100));
          return (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 96px 56px 24px",
                gap: 8,
                alignItems: "center",
                marginBottom: 6,
              }}
            >
              <input
                className="num"
                style={{ textAlign: "left", fontFamily: t.fontB }}
                value={trL(o.nome)}
                onChange={(e) => upd((c) => (c.custo.outros[i].nome = e.target.value))}
              />
              <input
                className="num"
                type="number"
                value={naMoeda(o, "v", cur, cx)}
                onChange={(e) => upd((c) => gravar(c.custo.outros[i], "v", +e.target.value, cur))}
              />
              <Pct share={(emUSD(o, "v", cx) / base) * 100} maxShare={maxShare} />
              <button onClick={() => upd((c) => c.custo.outros.splice(i, 1))} style={rmBtn}>
                ×
              </button>
            </div>
          );
        })}
        <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 8, flexWrap: "wrap" }}>
          <button
            className="btn"
            onClick={() => upd((c) => c.custo.outros.push({ nome: tr("Novo custo", "New cost"), v: 0 }))}
            style={{ background: t.brand, color: "#fff" }}
          >
            {"+ "}
            {tr("Adicionar custo", "Add cost")}
          </button>
          <span style={{ fontSize: 11, color: t.faint }}>
            {unit(csym(cur), tr("ano", "yr"), notacao)}
            {" · "}
            {tr("% sobre o COE", "% of EOC")}
          </span>
        </div>
      </Card>
      <Card title={tr("Regime de posse da área/instalação", "Area/facility tenure")} icon="◆">
        <div className="fieldcol">
          <div>
            <div className="lbl" style={{ marginBottom: 4 }}>
              {tr("Regime", "Tenure")}
            </div>
            <select
              value={ra.tipo}
              onChange={(e) => upd((c) => (c.regimeArea.tipo = e.target.value))}
              style={{ width: "100%" }}
            >
              <option value="propria">{tr("Própria", "Owned")}</option>
              <option value="alugada">{tr("Alugada", "Rented")}</option>
              <option value="arrendada">{tr("Arrendada", "Leased")}</option>
            </select>
          </div>
          {ra.tipo === "propria" ? (
            <MoneyF
              label={
                tr("Custo de oportunidade da área", "Area opportunity cost") +
                " (" +
                unit(csym(cur), tr("ano", "yr"), notacao) +
                ")"
              }
              obj={ra}
              k="custoOport"
              cur={cur}
              cx={cx}
              on={(x) => upd((c) => gravar(c.regimeArea, "custoOport", x, cur))}
              step={100}
            />
          ) : (
            <MoneyF
              label={tr("Aluguel/arrendamento", "Rent/lease") + " (" + unit(csym(cur), tr("ano", "yr"), notacao) + ")"}
              obj={ra}
              k="aluguel"
              cur={cur}
              cx={cx}
              on={(x) => upd((c) => gravar(c.regimeArea, "aluguel", x, cur))}
              step={100}
            />
          )}
        </div>
        <div style={{ fontSize: 11, color: t.faint, marginTop: 6 }}>
          {tr(
            "Área própria: entra como custo de oportunidade no CTP. Alugada/arrendada: entra como custo operacional (COE).",
            "Owned: enters as opportunity cost in TPC. Rented/leased: enters as an operating cost (EOC).",
          )}
        </div>
      </Card>
      <Card title={tr("Estrutura de custos (COE → COT → CTP)", "Cost structure (EOC → TOC → TPC)")} icon="◇">
        <CostRow
          label="COE"
          desc={tr(
            "Custo Operacional Efetivo — desembolsos do ciclo produtivo",
            "Effective Operating Cost — cycle cash outlays",
          )}
          value={money(M.coe, cur, cx)}
        />
        <CostSub
          label={tr("+ Encargos sociais (CLT)", "+ Social charges (CLT)")}
          value={money(M.encSociais, cur, cx)}
        />
        <CostSub
          label={tr("+ Encargos financeiros (custeio)", "+ Financial charges (working cap.)")}
          value={money(M.encFinanceiros, cur, cx)}
        />
        <CostSub
          label={tr("+ Depreciação dos equipamentos", "+ Equipment depreciation")}
          value={money(M.depEquip, cur, cx)}
        />
        <CostRow
          label="COT"
          desc={tr("Custo Operacional Total", "Total Operating Cost")}
          value={money(M.cot, cur, cx)}
        />
        <CostSub
          label={tr("+ Depreciação da construção civil", "+ Civil construction depreciation")}
          value={money(M.depCivil, cur, cx)}
        />
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8, alignItems: "center", padding: "3px 0" }}
        >
          <label
            style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: t.muted, cursor: "pointer" }}
          >
            <input
              type="checkbox"
              checked={!!S.ctp.remEmpregadorInc}
              onChange={(e) => upd((c) => (c.ctp.remEmpregadorInc = e.target.checked))}
            />
            {tr("+ Remuneração do empregador (opcional)", "+ Employer's pay (optional)")}
            {" (" + csym(cur) + ")"}
          </label>
          <input
            className="num"
            style={{ width: 96 }}
            type="number"
            value={naMoeda(S.ctp, "remEmpregador", cur, cx)}
            disabled={!S.ctp.remEmpregadorInc}
            onChange={(e) => upd((c) => gravar(c.ctp, "remEmpregador", +e.target.value, cur))}
          />
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto auto",
            gap: 8,
            alignItems: "center",
            padding: "3px 0",
          }}
        >
          <label
            style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: t.muted, cursor: "pointer" }}
          >
            <input
              type="checkbox"
              checked={!!S.ctp.jurosCapitalInc}
              onChange={(e) => upd((c) => (c.ctp.jurosCapitalInc = e.target.checked))}
            />
            {tr("+ Juros sobre o capital investido (opcional)", "+ Interest on invested capital (optional)")}
            {" (" + tr("% a.a.", "% p.a.") + ")"}
          </label>
          <input
            className="num"
            style={{ width: 70 }}
            type="number"
            step={0.5}
            value={+((S.ctp.jurosCapitalTaxa || 0) * 100).toFixed(4)}
            disabled={!S.ctp.jurosCapitalInc}
            onChange={(e) => upd((c) => (c.ctp.jurosCapitalTaxa = (+e.target.value || 0) / 100))}
          />
          <span style={{ fontFamily: t.fontM, fontSize: 12.5, color: t.muted }}>{money(M.jurosCapital, cur, cx)}</span>
        </div>
        {S.ctp.jurosCapitalInc && (
          <div style={{ fontSize: 11, color: t.faint, lineHeight: 1.5 }}>
            {tr(
              "Os juros incidem sobre metade do valor das construções e dos equipamentos (capital médio) e sobre o valor integral de licenças e projetos.",
              "Interest applies to half the value of buildings and equipment (average capital) and to the full value of licences and design.",
            )}
          </div>
        )}
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8, alignItems: "center", padding: "3px 0" }}
        >
          <label
            style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: t.muted, cursor: "pointer" }}
          >
            <input
              type="checkbox"
              checked={!!S.ctp.amortizacaoInc}
              onChange={(e) => upd((c) => (c.ctp.amortizacaoInc = e.target.checked))}
            />
            {tr("+ Amortização do investimento (opcional)", "+ Investment amortization (optional)")}
          </label>
          <span style={{ fontFamily: t.fontM, fontSize: 12.5, color: t.muted }}>{money(M.amortizacao, cur, cx)}</span>
        </div>
        <CostSub
          label={
            ra.tipo === "propria"
              ? tr("+ Custo de oportunidade da área", "+ Area opportunity cost")
              : tr("aluguel/arrendamento (já no COE)", "rent/lease (already in EOC)")
          }
          value={ra.tipo === "propria" ? money(M.custoOportArea, cur, cx) : "—"}
        />
        <CostRow
          label="CTP"
          desc={tr("Custo Total da Produção", "Total Production Cost")}
          value={money(M.ctp, cur, cx)}
          strong={true}
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 8,
            alignItems: "center",
            padding: "8px 0 3px",
            borderTop: `1px solid ${t.line}`,
            marginTop: 6,
          }}
        >
          <label style={{ fontSize: 12.5, color: t.text, fontWeight: 600 }}>
            {tr("Base do fluxo de caixa", "Cash-flow basis")}
          </label>
          <select
            value={S.params.fluxoBase === "ctp" ? "ctp" : "cot"}
            onChange={(e) => upd((c) => (c.params.fluxoBase = e.target.value))}
            style={{ width: 150 }}
          >
            <option value="cot">
              {"COT — "}
              {tr("Custo Operacional Total (padrão)", "Total Operating Cost (default)")}
            </option>
            <option value="ctp">
              {"CTP — "}
              {tr("Custo Total da Produção", "Total Production Cost")}
            </option>
          </select>
        </div>
        <div style={{ fontSize: 11, color: t.faint, marginTop: 6, lineHeight: 1.5 }}>
          {tr(
            "Base de cálculo por ciclo produtivo. O fluxo de caixa anual usa (Receita − base selecionada) × ",
            "Per-production-cycle basis. The annual cash flow uses (Revenue − selected basis) × ",
          ) +
            nBR(M.ciclosAno, 2) +
            tr(
              " ciclos/ano. O caso-base do viveiro abre com o CTP, como no estudo de referência; os demais sistemas abrem com o COT. A base escolhida também define o ponto de nivelamento de referência do IVP.",
              " cycles/year. The pond base case opens with the TPC, as in the reference study; the other systems open with the TOC. The chosen basis also sets the reference break-even point used by the PVI.",
            )}
        </div>
      </Card>
      <Card
        title={tr("Financiamento do custeio (capital de giro)", "Working-capital financing")}
        icon="◆"
        note={M.custAtivo ? pct(M.taxaCicloEf) + tr(" por ciclo", " per cycle") : tr("sem financiamento", "unfinanced")}
      >
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 12.5,
            color: t.muted,
            cursor: "pointer",
            marginBottom: 8,
          }}
        >
          <input
            type="checkbox"
            checked={M.custAtivo}
            onChange={(e) =>
              upd((c) => {
                if (!c.custeio) c.custeio = { ...CUSTEIO_CFG };
                c.custeio.ativo = e.target.checked;
              })
            }
          />
          {tr(
            "O projeto necessita de financiamento para o custeio da produção",
            "The project needs financing for production working capital",
          )}
        </label>
        {M.custAtivo ? (
          <div>
            <div style={{ marginBottom: 8 }}>
              <div className="lbl" style={{ marginBottom: 4 }}>
                {tr("Programa / linha de crédito", "Program / credit line")}
              </div>
              <select
                value={cust.programa}
                onChange={(e) => upd((c) => (c.custeio.programa = e.target.value))}
                style={{ width: "100%" }}
              >
                {PROG_CUSTEIO.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nome()}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ marginBottom: 8 }}>
              <div className="lbl" style={{ marginBottom: 4 }}>
                {tr("Forma de informar o encargo", "How to enter the charge")}
              </div>
              <select
                value={cust.modo}
                onChange={(e) => upd((c) => (c.custeio.modo = e.target.value))}
                style={{ width: "100%" }}
              >
                <option value="efetiva">
                  {tr("Taxa efetiva por ciclo (direta)", "Effective rate per cycle (direct)")}
                </option>
                <option value="anual">
                  {tr("Taxa anual + carência (calculada)", "Annual rate + grace (computed)")}
                </option>
              </select>
            </div>
            <div className="fieldcol">
              <PctF
                label={tr("% do custeio financiado", "% of working capital financed")}
                v={cust.pctFin}
                on={(x) => upd((c) => (c.custeio.pctFin = x))}
              />
              {cust.modo === "efetiva" ? (
                <PctF
                  label={tr(
                    "Taxa efetiva sobre o custeio (por ciclo)",
                    "Effective rate on working capital (per cycle)",
                  )}
                  v={cust.taxaEfetiva}
                  on={(x) => upd((c) => (c.custeio.taxaEfetiva = x))}
                />
              ) : (
                <>
                  <PctF
                    label={tr("Taxa de juros (a.a.)", "Interest rate (p.a.)")}
                    v={cust.taxaAA}
                    on={(x) => upd((c) => (c.custeio.taxaAA = x))}
                  />
                  <Field
                    label={tr("Carência após a colheita (dias)", "Grace after harvest (days)")}
                    v={cust.carenciaDias}
                    on={(x) => upd((c) => (c.custeio.carenciaDias = x))}
                    step={15}
                  />
                  <Field
                    label={tr("Prazo de pagamento (meses)", "Repayment term (months)")}
                    v={cust.prazoMeses}
                    on={(x) => upd((c) => (c.custeio.prazoMeses = x))}
                    step={1}
                  />
                </>
              )}
            </div>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 12.5,
                color: t.muted,
                cursor: "pointer",
                margin: "8px 0 4px",
              }}
            >
              <input
                type="checkbox"
                checked={!!cust.encSociaisInc}
                onChange={(e) => upd((c) => (c.custeio.encSociaisInc = e.target.checked))}
              />
              {tr("Financiar também os encargos sociais", "Also finance the social charges")}
            </label>
            <Row
              label={tr("Custeio financiado (por ciclo)", "Financed working capital (per cycle)")}
              value={money(M.custeioFin / (M.ciclosAno || 1), cur, cx)}
            />
            {cust.modo === "anual" && (
              <Row
                label={tr("Exposição (ciclo + carência)", "Exposure (cycle + grace)")}
                value={nBR(((S.zoo.cicloDias || 0) + (cust.carenciaDias || 0)) / 365, 2) + tr(" ano", " yr")}
              />
            )}
            <Row
              label={tr("Taxa efetiva sobre o custeio", "Effective rate on working capital")}
              value={pct(M.taxaCicloEf, 2)}
            />
            <Row
              label={tr("Encargos financeiros (por ciclo)", "Financial charges (per cycle)")}
              value={money(M.encFinanceiros / (M.ciclosAno || 1), cur, cx)}
            />
            <Row
              label={tr("Encargos financeiros (por ano)", "Financial charges (per year)")}
              value={money(M.encFinanceiros, cur, cx)}
              strong={true}
              last={true}
            />
            <div style={{ fontSize: 11, color: t.faint, marginTop: 8, lineHeight: 1.5 }}>
              {tr(
                "O encargo é rateado por item na proporção do custeio financiado (valor do item × % financiado × taxa efetiva) e compõe o COT. As taxas variam por programa, safra e enquadramento: informe a taxa vigente (fonte: Manual de Crédito Rural — MCR/Bacen).",
                "The charge is allocated per item in proportion to the financed working capital (item × % financed × effective rate) and composes the TOC. Rates vary by program, season and eligibility: enter the current rate (source: Rural Credit Manual — MCR/Bacen).",
              )}
            </div>
          </div>
        ) : (
          <div style={{ fontSize: 11.5, color: t.faint, lineHeight: 1.5 }}>
            {tr(
              "Custeio bancado com recursos próprios: não há encargos financeiros, e a coluna correspondente é omitida do relatório.",
              "Working capital funded with own resources: there are no financial charges, and the matching column is omitted from the report.",
            )}
          </div>
        )}
      </Card>
    </div>
  );
}

function TabReceita({ S, M, cur, cx, upd, notacao }) {
  return (
    <div className="grid2" style={{ alignItems: "start" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Card title={tr("Preço de venda", "Sale price")} icon="◆">
          <MoneyF
            label={tr("Preço do produto", "Product price") + " (" + unit(csym(cur), "kg", notacao) + ")"}
            obj={S.receita}
            k="precoProduto"
            cur={cur}
            cx={cx}
            on={(x) => upd((c) => gravar(c.receita, "precoProduto", x, cur))}
            step={0.02}
            lever={true}
          />
          <Row label={tr("Produção anual", "Annual production")} value={nBR(M.producao) + " kg"} />
          <Row
            label={tr("Receita bruta anual", "Annual gross revenue")}
            value={money(M.rb, cur, cx)}
            strong={true}
            last={true}
          />
        </Card>
        <Card title={tr("Variação para sensibilidade (±%)", "Sensitivity variation (±%)")} icon="◈">
          <div style={{ fontSize: 11.5, color: t.muted, marginBottom: 8, lineHeight: 1.4 }}>
            {tr(
              "Amplitude de variação, para cima e para baixo, aplicada nos cenários de sensibilidade do relatório (TIR e TIRm).",
              "Up-and-down variation range applied to the report's sensitivity scenarios (IRR and MIRR).",
            )}
          </div>
          <div className="fieldcol">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="lbl" style={{ flex: 1, minWidth: 0 }}>
                {tr("Preço de comercialização (±%)", "Sale price (±%)")}
              </div>
              <input
                className="num"
                style={{ width: 118, flexShrink: 0 }}
                type="number"
                step={1}
                value={Math.round((S.params.varPreco || 0) * 100)}
                onChange={(e) => upd((c) => (c.params.varPreco = Math.max(0, (+e.target.value || 0) / 100)))}
              />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="lbl" style={{ flex: 1, minWidth: 0 }}>
                {tr("Preço da ração (±%)", "Feed price (±%)")}
              </div>
              <input
                className="num"
                style={{ width: 118, flexShrink: 0 }}
                type="number"
                step={1}
                value={Math.round((S.params.varRacao || 0) * 100)}
                onChange={(e) => upd((c) => (c.params.varRacao = Math.max(0, (+e.target.value || 0) / 100)))}
              />
            </div>
          </div>
        </Card>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Card
          title={tr("Rampa de produção (primeiros anos)", "Production ramp (early years)")}
          icon="◆"
          note={S.params.rampaAtiva ? tr("ativa", "on") : tr("desativada", "off")}
        >
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 12.5,
              color: t.muted,
              cursor: "pointer",
              marginBottom: 8,
            }}
          >
            <input
              type="checkbox"
              checked={!!S.params.rampaAtiva}
              onChange={(e) => upd((c) => (c.params.rampaAtiva = e.target.checked))}
            />
            {tr(
              "Aplicar rampa (produção parcial nos primeiros anos)",
              "Apply ramp (partial production in early years)",
            )}
          </label>
          {S.params.rampaAtiva && (
            <div>
              {(S.params.rampa || []).map((r, i) => (
                <div
                  key={i}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "70px 1fr 52px 24px",
                    gap: 8,
                    alignItems: "center",
                    marginBottom: 6,
                  }}
                >
                  <span style={{ fontSize: 12, color: t.muted }}>
                    {tr("Ano", "Year")} {i + 1}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={r}
                    onChange={(e) => upd((c) => (c.params.rampa[i] = +e.target.value))}
                  />
                  <span style={{ fontFamily: t.fontM, fontSize: 12.5, textAlign: "right" }}>{nBR(r * 100, 0)}%</span>
                  <button onClick={() => upd((c) => c.params.rampa.splice(i, 1))} style={rmBtn}>
                    ×
                  </button>
                </div>
              ))}
              <button
                className="btn"
                onClick={() =>
                  upd((c) => {
                    if (!c.params.rampa) c.params.rampa = [];
                    c.params.rampa.push(1);
                  })
                }
                style={{
                  background: t.surface,
                  color: t.brand,
                  border: `1px solid ${t.line}`,
                  fontSize: 11,
                  marginTop: 2,
                }}
              >
                {"+ "}
                {tr("Ano", "Year")}
              </button>
              <div style={{ fontSize: 11, color: t.faint, marginTop: 8, lineHeight: 1.5 }}>
                {tr(
                  "Fração da produção plena em cada ano inicial; anos além da lista assumem 100%. Escala receita e custos variáveis; os custos fixos permanecem integrais.",
                  "Fraction of full production in each early year; years beyond the list assume 100%. Scales revenue and variable costs; fixed costs stay full.",
                )}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

function HeadKpi({ label, value, accent }) {
  return (
    <div>
      <div style={{ fontSize: 11.5, color: "rgba(234,243,241,.78)", marginBottom: 3 }}>{label}</div>
      <div style={{ fontFamily: t.fontM, fontSize: 23, fontWeight: 700, color: accent }}>{value}</div>
    </div>
  );
}

function TileKpi({ label, value, sub, tone }) {
  return (
    <div style={{ border: `1px solid ${t.line}`, borderRadius: 10, padding: "10px 12px", background: t.surface }}>
      <div style={{ fontSize: 11, color: t.muted, marginBottom: 5, lineHeight: 1.25, minHeight: 28 }}>{label}</div>
      <div style={{ fontFamily: t.fontM, fontSize: 17, fontWeight: 700, color: tone || t.ink }}>{value}</div>
      {sub && <div style={{ fontSize: 10, color: t.faint, fontFamily: t.fontM, marginTop: 2 }}>{trF(sub)}</div>}
    </div>
  );
}

function simWith(S, dPreco, dRacao, dFca, dMortPP) {
  const S2 = JSON.parse(JSON.stringify(S));
  S2.receita.precoProduto = (S.receita.precoProduto || 0) * (1 + dPreco);
  if (S2.custo && Array.isArray(S2.custo.racoes))
    S2.custo.racoes.forEach((r) => {
      r.preco = (r.preco || 0) * (1 + dRacao);
    });
  S2.zoo.fca = (S.zoo.fca || 0) * (1 + dFca);
  S2.zoo.mortalidade = Math.min(95, Math.max(0, (S.zoo.mortalidade || 0) + dMortPP));
  return compute(S2);
}

const triSample = (min, mode, max) => {
  if (max <= min) return mode;
  const u = Math.random(),
    f = (mode - min) / (max - min);
  return u < f
    ? min + Math.sqrt(u * (max - min) * (mode - min))
    : max - Math.sqrt((1 - u) * (max - min) * (max - mode));
};

function PieComp({ data, title, cur, cx }) {
  const tot = data.reduce((a, e) => a + e.value, 0) || 1;
  return (
    <div className="card" style={{ padding: 16 }}>
      <CardT>{title}</CardT>
      <div style={{ display: "grid", gridTemplateColumns: "170px 1fr", gap: 14, alignItems: "center" }}>
        <div style={{ height: 180 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={40} outerRadius={70} paddingAngle={2}>
                {data.map((e, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v) => money(v, cur, cx)}
                contentStyle={{ fontFamily: t.fontM, fontSize: 12, borderRadius: 8 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div>
          {data.map((e, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "3px 0",
                borderBottom: `1px solid ${t.lineSoft}`,
              }}
            >
              <span
                style={{ width: 10, height: 10, borderRadius: 3, background: CHART_COLORS[i % CHART_COLORS.length] }}
              />
              <span style={{ fontSize: 12, color: t.muted, flex: 1 }}>{e.name}</span>
              <span style={{ fontFamily: t.fontM, fontSize: 12 }}>{money(e.value, cur, cx)}</span>
              <span style={{ fontFamily: t.fontM, fontSize: 12, fontWeight: 600, width: 52, textAlign: "right" }}>
                {nBR((e.value / tot) * 100, 1)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TabResultados({
  S,
  upd,
  dolarData,
  M,
  cur,
  cx,
  selInd,
  toggleInd,
  setAllInd,
  sensVar,
  sensLevels,
  setSensLevels,
  changeSensVar,
  sensResults,
}) {
  const [selOpen, setSelOpen] = useState(false);
  const [mc, setMc] = useState(null);
  const [riskKey, setRiskKey] = useState("vpl");
  const [sensInd, setSensInd] = useState("vpl");
  const ri = riskInd(riskKey);
  const vp = S.params.varPreco || 0,
    vr = S.params.varRacao || 0;
  const vf = S.params.varFca != null ? S.params.varFca : 0.1;
  const vm = S.params.varMort != null ? S.params.varMort : 5;
  const setP = (k, v) => upd((c) => (c.params[k] = v));
  const tornado = useMemo(() => {
    const base = ri.get(M);
    const items = [
      {
        k: tr("Preço de venda", "Sale price"),
        faixa: "±" + nBR(vp * 100, 0) + "%",
        lo: ri.get(simWith(S, -vp, 0, 0, 0)),
        hi: ri.get(simWith(S, vp, 0, 0, 0)),
      },
      {
        k: tr("Preço da ração", "Feed price"),
        faixa: "±" + nBR(vr * 100, 0) + "%",
        lo: ri.get(simWith(S, 0, vr, 0, 0)),
        hi: ri.get(simWith(S, 0, -vr, 0, 0)),
      },
      {
        k: tr("FCA", "FCR"),
        faixa: "±" + nBR(vf * 100, 0) + "%",
        lo: ri.get(simWith(S, 0, 0, vf, 0)),
        hi: ri.get(simWith(S, 0, 0, -vf, 0)),
      },
      {
        k: tr("Mortalidade", "Mortality"),
        faixa: "±" + nBR(vm, 0) + "pp",
        lo: ri.get(simWith(S, 0, 0, 0, vm)),
        hi: ri.get(simWith(S, 0, 0, 0, -vm)),
      },
    ]
      .filter((it) => it.lo != null && it.hi != null && !isNaN(it.lo) && !isNaN(it.hi))
      .map((it) => ({
        ...it,
        min: Math.min(it.lo, it.hi),
        max: Math.max(it.lo, it.hi),
        swing: Math.abs(it.hi - it.lo),
      }));
    items.sort((a, b) => b.swing - a.swing);
    return { base, items };
  }, [S, M, riskKey, vp, vr, vf, vm]);
  const runMC = () => {
    const N = 800,
      vals = [];
    for (let i = 0; i < N; i++) {
      const m = simWith(S, triSample(-vp, 0, vp), triSample(-vr, 0, vr), triSample(-vf, 0, vf), triSample(-vm, 0, vm));
      const v = ri.get(m);
      if (v != null && !isNaN(v)) vals.push(v);
    }
    if (!vals.length) {
      setMc(null);
      return;
    }
    vals.sort((a, b) => a - b);
    const n = vals.length,
      q = (p) => vals[Math.floor(p * (n - 1))];
    const thr = ri.thr(M);
    const ok = (ri.dir === "gt" ? vals.filter((v) => v > thr) : vals.filter((v) => v < thr)).length / n;
    const lo = vals[0],
      hi = vals[n - 1],
      bins = 16,
      w = (hi - lo) / bins || 1;
    const hist = Array.from({ length: bins }, (_, k) => ({ x: lo + w * (k + 0.5), n: 0 }));
    vals.forEach((v) => {
      const k = Math.min(bins - 1, Math.max(0, Math.floor((v - lo) / w)));
      hist[k].n++;
    });
    setMc({
      n,
      ok,
      thr,
      key: riskKey,
      p5: q(0.05),
      p50: q(0.5),
      p95: q(0.95),
      mean: vals.reduce((a, b) => a + b, 0) / n,
      hist,
    });
  };
  const tRange = (() => {
    const vs = tornado.items.flatMap((i) => [i.min, i.max]).concat([tornado.base]);
    const mn = Math.min(...vs),
      mx = Math.max(...vs);
    return { mn, mx, span: mx - mn || 1 };
  })();
  const ris = riskInd(sensInd);
  const sensVarLabel = (SENS_VARS.find((v) => v.key === sensVar) || SENS_VARS[0]).label();
  const sensPlot = sensResults.map((r) => {
    const raw = r[sensInd];
    const thr = ris.thr(M);
    return {
      nivel: r.nivel,
      raw,
      v: ris.key === "tir" && !tirExibivel(raw) ? null : riskPlot(ris, raw, cur, cx),
      ok: raw == null || isNaN(raw) ? false : ris.dir === "gt" ? raw > thr : raw < thr,
    };
  });
  const inds = indicatorList(M, cur, cx);
  const bySel = (g) => inds.filter((x) => x.grupo === g && selInd[x.id]);
  const viavel = M.vpl >= 0 && M.tir != null && M.tir >= M.tma;
  const nSel = inds.filter((x) => selInd[x.id]).length;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div
        className="card"
        style={{
          padding: 18,
          background: `linear-gradient(135deg, ${t.brandDeep}, ${t.brand})`,
          color: "#EAF3F1",
          border: "none",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
          <span style={{ fontFamily: t.fontD, fontWeight: 600, fontSize: 15 }}>
            {tr("Painel de resultados", "Results dashboard")}
          </span>
          <span
            style={{
              padding: "3px 10px",
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 700,
              background: viavel ? "rgba(95,191,155,.25)" : "rgba(210,96,58,.28)",
              color: viavel ? "#BFF3E0" : "#FFC9B4",
              border: `1px solid ${viavel ? "rgba(95,191,155,.5)" : "rgba(210,96,58,.5)"}`,
            }}
          >
            {viavel
              ? tr("✓ Projeto viável na TMA", "✓ Viable at MAR")
              : tr("△ Atenção: abaixo da TMA", "△ Caution: below MAR")}
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 14 }}>
          <HeadKpi
            label={tr("VPL na TMA", "NPV at MAR")}
            value={money(M.vpl, cur, cx)}
            accent={M.vpl >= 0 ? "#F2C879" : "#FFB199"}
          />
          <HeadKpi label="TIR" value={pctTIR(M.tir)} accent="#8FE8D2" />
          <HeadKpi
            label="Payback"
            value={M.pb == null ? "—" : nBR(M.pb, 2) + " " + tr("anos", "yrs")}
            accent="#8FE8D2"
          />
          <HeadKpi
            label={tr("Resultado líquido / ano", "Net result / year")}
            value={money(M.resultado, cur, cx)}
            accent={M.resultado >= 0 ? "#F2C879" : "#FFB199"}
          />
        </div>
      </div>
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
          <CardT nomb={true}>{tr("Indicadores", "Indicators")}</CardT>
          <span style={{ fontSize: 12, color: t.faint }}>
            {nSel}/{inds.length} {tr("selecionados", "selected")}
          </span>
          <button
            className="btn"
            onClick={() => setSelOpen((o) => !o)}
            style={{
              marginLeft: "auto",
              background: selOpen ? t.brand : t.surface,
              color: selOpen ? "#fff" : t.brand,
              border: `1px solid ${t.line}`,
            }}
          >
            {selOpen ? tr("Fechar seleção", "Close selection") : tr("Selecionar indicadores", "Select indicators")}
          </button>
        </div>
        {selOpen && (
          <div
            style={{
              border: `1px solid ${t.line}`,
              borderRadius: 10,
              padding: 12,
              marginBottom: 14,
              background: t.surfaceAlt,
            }}
          >
            <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
              <button
                className="btn"
                onClick={() => setAllInd(true)}
                style={{ background: t.surface, border: `1px solid ${t.line}`, fontSize: 11 }}
              >
                {tr("Marcar todos", "Select all")}
              </button>
              <button
                className="btn"
                onClick={() => setAllInd(false)}
                style={{ background: t.surface, border: `1px solid ${t.line}`, fontSize: 11 }}
              >
                {tr("Limpar", "Clear")}
              </button>
            </div>
            {GRUPOS_IND.map(([gid, glabel]) => {
              const gi = inds.filter((x) => x.grupo === gid);
              if (!gi.length) return null;
              return (
                <div key={gid} style={{ marginBottom: 8 }}>
                  <div
                    style={{
                      fontFamily: t.fontD,
                      fontSize: 11,
                      fontWeight: 600,
                      color: t.brand,
                      textTransform: "uppercase",
                      letterSpacing: ".03em",
                      marginBottom: 4,
                    }}
                  >
                    {glabel()}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {gi.map((x) => (
                      <label
                        key={x.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 5,
                          fontSize: 11.5,
                          color: t.muted,
                          cursor: "pointer",
                          background: selInd[x.id] ? "rgba(20,184,166,.12)" : t.surface,
                          border: `1px solid ${selInd[x.id] ? t.accent : t.line}`,
                          padding: "3px 8px",
                          borderRadius: 6,
                        }}
                      >
                        <input type="checkbox" checked={!!selInd[x.id]} onChange={() => toggleInd(x.id)} />
                        {x.label}
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {GRUPOS_IND.map(([gid, glabel]) => {
          const gi = bySel(gid);
          if (!gi.length) return null;
          return (
            <div key={gid} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ width: 4, height: 14, borderRadius: 2, background: t.accent }} />
                <span style={{ fontFamily: t.fontD, fontWeight: 600, fontSize: 12.5, color: t.ink }}>{glabel()}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(158px, 1fr))", gap: 10 }}>
                {gi.map((x) => (
                  <TileKpi key={x.id} label={x.label} value={x.value} sub={x.sub} tone={x.tone} />
                ))}
              </div>
            </div>
          );
        })}
        {nSel === 0 && (
          <div style={{ fontSize: 12.5, color: t.faint, padding: 8 }}>
            {tr(
              "Nenhum indicador selecionado. Use ‘Selecionar indicadores’.",
              "No indicator selected. Use ‘Select indicators’.",
            )}
          </div>
        )}
      </div>
      <Card title={tr("Taxa Mínima de Atratividade (TMA)", "Minimum Attractive Rate (MAR)")} icon="◆" note={pct(M.tma)}>
        <div className="fieldcol">
          <div>
            <div className="lbl" style={{ marginBottom: 4 }}>
              {tr("Fonte da taxa oficial", "Official rate source")}
            </div>
            <select
              value={S.params.tmaFonte}
              onChange={(e) => upd((c) => (c.params.tmaFonte = e.target.value))}
              style={{ width: "100%" }}
            >
              {TMA_FONTES.map(([id, lb]) => (
                <option key={id} value={id}>
                  {trL(lb)}
                </option>
              ))}
            </select>
          </div>
          <PctF
            label={tr("Taxa oficial", "Official rate")}
            v={S.params.tmaOficial}
            on={(x) => upd((c) => (c.params.tmaOficial = x))}
          />
          <PctF
            label={tr("Prêmio de risco (EMBI+)", "Risk premium (EMBI+)")}
            v={S.params.tmaPremio}
            on={(x) => upd((c) => (c.params.tmaPremio = x))}
          />
        </div>
        <div className="fieldcol" style={{ marginTop: 4 }}>
          <PctF
            label={tr("Variação ± da faixa", "Band variation ±")}
            v={S.params.tmaVariacao}
            on={(x) => upd((c) => (c.params.tmaVariacao = x))}
          />
          <div style={{ gridColumn: "span 2" }}>
            <Row
              label={tr("TMA = taxa oficial + prêmio de risco", "MAR = official rate + risk premium")}
              value={pct(M.tma)}
              strong={true}
              last={true}
            />
          </div>
        </div>
        <div style={{ fontSize: 11, color: t.faint, marginTop: 8, lineHeight: 1.5 }}>
          {tr(
            "Fontes: SELIC/SGS — Banco Central; prêmio de risco — EMBI+ Brasil (IPEAData); Tesouro Direto para rentabilidade de títulos. A data herda a data do câmbio (",
            "Sources: SELIC/SGS — Central Bank; risk premium — EMBI+ Brazil (IPEAData); Treasury Direct for bond yields. Date inherits the exchange date (",
          ) +
            dolarData +
            tr(
              "); a busca ao vivo entra no produto real. A TMA baliza o VPL/VPLa e é marcada no gráfico de TIR/TIRm.",
              "); live lookup ships in production. MAR benchmarks NPV/ANPV and is marked on the IRR/MIRR chart.",
            )}
        </div>
      </Card>
      <div className="grid2" style={{ alignItems: "start" }}>
        <div className="card" style={{ padding: 16 }}>
          <CardT>{tr("VPL e VPLa em torno da TMA", "NPV & ANPV around the MAR")}</CardT>
          <table>
            <thead>
              <tr>
                <th>{tr("Taxa de desconto", "Discount rate")}</th>
                <th>VPL</th>
                <th>VPLa</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontFamily: t.fontB }}>
                  {tr("TMA − Δ", "MAR − Δ")}
                  {" ("}
                  {pct(M.tma - M.varTma)})
                </td>
                <td style={{ color: M.vplTaxaMenor >= 0 ? t.pos : t.neg }}>{money(M.vplTaxaMenor, cur, cx)}</td>
                <td>{money(M.vplaTaxaMenor, cur, cx)}</td>
              </tr>
              <tr style={{ background: t.surfaceAlt, fontWeight: 700 }}>
                <td style={{ fontFamily: t.fontB }}>
                  {tr("TMA", "MAR")}
                  {" ("}
                  {pct(M.tma)})
                </td>
                <td style={{ color: M.vpl >= 0 ? t.gold : t.neg }}>{money(M.vpl, cur, cx)}</td>
                <td>{money(M.vpla, cur, cx)}</td>
              </tr>
              <tr>
                <td style={{ fontFamily: t.fontB }}>
                  {tr("TMA + Δ", "MAR + Δ")}
                  {" ("}
                  {pct(M.tma + M.varTma)})
                </td>
                <td style={{ color: M.vplTaxaMaior >= 0 ? t.pos : t.neg }}>{money(M.vplTaxaMaior, cur, cx)}</td>
                <td>{money(M.vplaTaxaMaior, cur, cx)}</td>
              </tr>
            </tbody>
          </table>
          <div style={{ fontSize: 11, color: t.faint, marginTop: 8 }}>
            {tr(
              "A TMA é o valor central; Δ é a variação escolhida na aba Sistema. Taxa menor ⇒ VPL maior.",
              "MAR is the central value; Δ is the variation set in the System tab. Lower rate ⇒ higher NPV.",
            )}
          </div>
        </div>
        <div className="card" style={{ padding: 16 }}>
          <CardT>{tr("TIR e TIRm × TMA", "IRR & MIRR × MAR")}</CardT>
          <div style={{ height: 190 }}>
            <ResponsiveContainer>
              <BarChart
                data={[
                  { name: "TIR", v: tirExibivel(M.tir) ? M.tir : null },
                  { name: "TIRm", v: M.tirm },
                ]}
                margin={{ top: 8, right: 8, left: 4, bottom: 0 }}
              >
                <CartesianGrid stroke={t.lineSoft} vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12, fill: t.muted, fontFamily: t.fontM }}
                  axisLine={{ stroke: t.line }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: t.muted, fontFamily: t.fontM }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => nBR(v * 100, 0) + "%"}
                  width={38}
                />
                <Tooltip
                  formatter={(v) => pct(v)}
                  contentStyle={{ fontFamily: t.fontM, fontSize: 12, borderRadius: 8 }}
                />
                <ReferenceLine
                  y={M.tma}
                  stroke={t.gold}
                  strokeDasharray="4 3"
                  label={{ value: "TMA " + pct(M.tma), position: "insideTopRight", fontSize: 10, fill: t.gold }}
                />
                <Bar dataKey="v" maxBarSize={70} radius={[4, 4, 0, 0]}>
                  {[M.tir, M.tirm].map((x, i) => (
                    <Cell key={i} fill={x != null && x >= M.tma ? t.pos : t.neg} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ fontSize: 11.5, color: t.muted, marginTop: 4 }}>
            {tr(
              "Verde: taxa acima da TMA (projeto atrativo). Vermelho: abaixo.",
              "Green: rate above MAR (attractive). Red: below.",
            )}
            {!tirExibivel(M.tir) && " " + notaNC()}
          </div>
        </div>
      </div>
      <div className="card" style={{ padding: 16 }}>
        <CardT>{tr("Fluxo de caixa e saldo acumulado", "Cash flow and accumulated balance")}</CardT>
        <div style={{ height: 240 }}>
          <ResponsiveContainer>
            <ComposedChart data={M.rows} margin={{ top: 8, right: 8, left: 4, bottom: 0 }}>
              <CartesianGrid stroke={t.lineSoft} vertical={false} />
              <XAxis
                dataKey="ano"
                tick={{ fontSize: 11, fill: t.muted, fontFamily: t.fontM }}
                axisLine={{ stroke: t.line }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: t.muted, fontFamily: t.fontM }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => (cur === "BRL" ? v * cx : v) / 1e3 + "k"}
                width={40}
              />
              <Tooltip
                formatter={(v, n) => [
                  money(v, cur, cx),
                  n === "cf" ? tr("Fluxo do ano", "Year flow") : tr("Acumulado", "Accumulated"),
                ]}
                labelFormatter={(l) => tr("Ano ", "Year ") + l}
                contentStyle={{ fontFamily: t.fontM, fontSize: 12, borderRadius: 8, border: `1px solid ${t.line}` }}
              />
              <ReferenceLine y={0} stroke={t.faint} />
              <Bar dataKey="cf" radius={[3, 3, 0, 0]} maxBarSize={26}>
                {M.rows.map((r, i) => (
                  <Cell key={i} fill={r.cf < 0 ? t.neg : t.pos} />
                ))}
              </Bar>
              <Line dataKey="cum" stroke={t.brand} strokeWidth={2.4} dot={{ r: 2.5, fill: t.brand }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
      <PieComp data={M.coePie} title={tr("Composição do custo (COE)", "Cost composition (EOC)")} cur={cur} cx={cx} />
      <PieComp data={M.cotPie} title={tr("Composição do custo (COT)", "Cost composition (TOC)")} cur={cur} cx={cx} />
      <PieComp data={M.custoPie} title={tr("Composição do custo (CTP)", "Cost composition (TPC)")} cur={cur} cx={cx} />
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 6 }}>
          <CardT nomb={true}>{tr("Análise de risco", "Risk analysis")}</CardT>
          <select
            value={riskKey}
            onChange={(e) => {
              setRiskKey(e.target.value);
              setMc(null);
            }}
            style={{ minWidth: 260 }}
          >
            {RISK_INDS.map((r) => (
              <option key={r.key} value={r.key}>
                {r.lab()}
              </option>
            ))}
          </select>
          <span style={{ marginLeft: "auto", fontFamily: t.fontM, fontSize: 13, fontWeight: 700, color: t.brand }}>
            {tr("valor base", "base value")}
            {": "}
            {riskFmt(ri, tornado.base, cur, cx)}
          </span>
        </div>
        <div style={{ fontSize: 12, color: t.muted, marginBottom: 10, lineHeight: 1.5 }}>
          {tr(
            "Cada variável é movida sozinha, para cima e para baixo, dentro da amplitude definida abaixo — as demais permanecem no valor base. A barra mostra o intervalo em que o indicador fica, e a lista é ordenada da variável mais influente para a menos influente. A simulação sorteia todas as variáveis ao mesmo tempo (distribuição triangular).",
            "Each variable is moved on its own, up and down, within the range set below — the others stay at base. The bar shows the resulting interval, and the list is ordered from the most to the least influential variable. The simulation draws all variables at once (triangular distribution).",
          )}
        </div>
        <div style={{ background: t.surfaceAlt, borderRadius: 8, padding: "9px 11px", marginBottom: 12 }}>
          <div className="lbl" style={{ marginBottom: 6 }}>
            {tr("Amplitude de variação (definida pelo analista)", "Variation range (set by the analyst)")}
          </div>
          <div className="grid2" style={{ gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div className="lbl" style={{ flex: 1 }}>
                {tr("Preço de venda (±%)", "Sale price (±%)")}
              </div>
              <input
                className="num"
                style={{ width: 84 }}
                type="number"
                step={1}
                value={Math.round(vp * 100)}
                onChange={(e) => setP("varPreco", Math.max(0, (+e.target.value || 0) / 100))}
              />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div className="lbl" style={{ flex: 1 }}>
                {tr("Preço da ração (±%)", "Feed price (±%)")}
              </div>
              <input
                className="num"
                style={{ width: 84 }}
                type="number"
                step={1}
                value={Math.round(vr * 100)}
                onChange={(e) => setP("varRacao", Math.max(0, (+e.target.value || 0) / 100))}
              />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div className="lbl" style={{ flex: 1 }}>
                {tr("FCA (±%)", "FCR (±%)")}
              </div>
              <input
                className="num"
                style={{ width: 84 }}
                type="number"
                step={1}
                value={Math.round(vf * 100)}
                onChange={(e) => setP("varFca", Math.max(0, (+e.target.value || 0) / 100))}
              />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div className="lbl" style={{ flex: 1 }}>
                {tr("Mortalidade (± pontos %)", "Mortality (± % points)")}
              </div>
              <input
                className="num"
                style={{ width: 84 }}
                type="number"
                step={1}
                value={vm}
                onChange={(e) => setP("varMort", Math.max(0, +e.target.value || 0))}
              />
            </div>
          </div>
        </div>
        <div className="grid2" style={{ alignItems: "start" }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: t.brand, marginBottom: 8 }}>
              {tr("Sensibilidade por variável — impacto no ", "Sensitivity by variable — impact on ") + ri.sh()}
            </div>
            {tornado.items.map((it, i) => {
              const l = ((it.min - tRange.mn) / tRange.span) * 100,
                w = ((it.max - it.min) / tRange.span) * 100,
                b = ((tornado.base - tRange.mn) / tRange.span) * 100;
              return (
                <div key={i} style={{ marginBottom: 10 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 11,
                      color: t.muted,
                      marginBottom: 2,
                    }}
                  >
                    <span>
                      {it.k} <span style={{ color: t.faint }}>{it.faixa}</span>
                    </span>
                    <span style={{ fontFamily: t.fontM }}>
                      {riskFmt(ri, it.min, cur, cx)}
                      {" → "}
                      {riskFmt(ri, it.max, cur, cx)}
                    </span>
                  </div>
                  <div style={{ position: "relative", height: 16, background: t.surfaceAlt, borderRadius: 4 }}>
                    <div
                      style={{
                        position: "absolute",
                        left: l + "%",
                        width: Math.max(w, 0.6) + "%",
                        top: 0,
                        bottom: 0,
                        background: t.brand,
                        opacity: 0.75,
                        borderRadius: 4,
                      }}
                    />
                    <div
                      style={{ position: "absolute", left: b + "%", top: -2, bottom: -2, width: 2, background: t.gold }}
                    />
                  </div>
                </div>
              );
            })}
            <div style={{ fontSize: 10.5, color: t.faint, marginTop: 4, lineHeight: 1.5 }}>
              {tr("Linha dourada = valor base", "Gold line = base value")}
              {" ("}
              {riskFmt(ri, tornado.base, cur, cx)}
              {"). "}
              {tr(
                "Quanto mais larga a barra, mais o indicador depende daquela variável.",
                "The wider the bar, the more the indicator depends on that variable.",
              )}
            </div>
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: t.brand }}>
                {tr("Simulação de Monte Carlo (800 cenários)", "Monte Carlo simulation (800 runs)")}
              </div>
              <button className="btn" onClick={runMC} style={{ background: t.brand, color: "#fff", fontSize: 11 }}>
                {tr("Rodar simulação", "Run simulation")}
              </button>
            </div>
            {!mc || mc.key !== riskKey ? (
              <div style={{ fontSize: 12, color: t.faint, padding: "22px 0", textAlign: "center" }}>
                {tr(
                  "Clique em “Rodar simulação” para estimar a probabilidade de o indicador atingir o limiar de referência.",
                  "Click “Run simulation” to estimate the probability of the indicator meeting the reference threshold.",
                )}
              </div>
            ) : (
              <div>
                <div style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                  <div
                    style={{
                      flex: 1,
                      background: mc.ok >= 0.5 ? "#EAF6F0" : "#FCF4E4",
                      borderRadius: 8,
                      padding: "8px 10px",
                    }}
                  >
                    <div style={{ fontSize: 10.5, color: t.muted }}>
                      P({ri.sh()} {ri.dir === "gt" ? ">" : "<"} {riskFmt(ri, mc.thr, cur, cx)})
                    </div>
                    <div
                      style={{
                        fontFamily: t.fontM,
                        fontSize: 20,
                        fontWeight: 700,
                        color: mc.ok >= 0.5 ? t.brand : t.gold,
                      }}
                    >
                      {nBR(mc.ok * 100, 1)}%
                    </div>
                  </div>
                  <div style={{ flex: 1, background: t.surfaceAlt, borderRadius: 8, padding: "8px 10px" }}>
                    <div style={{ fontSize: 10.5, color: t.muted }}>
                      {ri.sh()} {tr("médio", "mean")}
                    </div>
                    <div style={{ fontFamily: t.fontM, fontSize: 20, fontWeight: 700 }}>
                      {riskFmt(ri, mc.mean, cur, cx)}
                    </div>
                  </div>
                </div>
                <div style={{ height: 132 }}>
                  <ResponsiveContainer>
                    <BarChart data={mc.hist} margin={{ top: 4, right: 6, left: 2, bottom: 14 }}>
                      <XAxis
                        dataKey="x"
                        tickFormatter={(v) => riskTick(ri, riskPlot(ri, v, cur, cx))}
                        tick={{ fontSize: 9, fontFamily: t.fontM }}
                        label={{
                          value: riskAxis(ri, cur),
                          position: "insideBottom",
                          offset: -10,
                          style: { fontSize: 10, fill: t.muted },
                        }}
                      />
                      <YAxis
                        tick={{ fontSize: 9, fontFamily: t.fontM }}
                        width={26}
                        label={{
                          value: tr("cenários", "runs"),
                          angle: -90,
                          position: "insideLeft",
                          style: { fontSize: 10, fill: t.muted, textAnchor: "middle" },
                        }}
                      />
                      <Tooltip
                        formatter={(v) => [v, tr("cenários", "runs")]}
                        labelFormatter={(v) => ri.sh() + " ≈ " + (ri.un === "pct" ? pct(v) : riskFmt(ri, v, cur, cx))}
                        contentStyle={{ fontFamily: t.fontM, fontSize: 11, borderRadius: 8 }}
                      />
                      <ReferenceLine x={mc.thr} stroke={t.gold} strokeDasharray="3 3" />
                      <Bar dataKey="n" fill={t.brand} radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 11,
                    color: t.muted,
                    marginTop: 4,
                    fontFamily: t.fontM,
                  }}
                >
                  <span>
                    {"P5 "}
                    {riskFmt(ri, mc.p5, cur, cx)}
                  </span>
                  <span>
                    {"P50 "}
                    {riskFmt(ri, mc.p50, cur, cx)}
                  </span>
                  <span>
                    {"P95 "}
                    {riskFmt(ri, mc.p95, cur, cx)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
          <CardT nomb={true}>{tr("Sensibilidade por níveis", "Sensitivity by levels")}</CardT>
          <select value={sensVar} onChange={(e) => changeSensVar(e.target.value)}>
            {SENS_VARS.map((v) => (
              <option key={v.key} value={v.key}>
                {v.label()}
              </option>
            ))}
          </select>
          <span style={{ fontSize: 11.5, color: t.faint }}>→</span>
          <select value={sensInd} onChange={(e) => setSensInd(e.target.value)} style={{ minWidth: 230 }}>
            {RISK_INDS.map((r) => (
              <option key={r.key} value={r.key}>
                {r.lab()}
              </option>
            ))}
          </select>
          <div style={{ marginLeft: "auto", display: "flex", gap: 6, alignItems: "center" }}>
            <span style={{ fontSize: 11, color: t.faint }}>{tr("níveis", "levels")}</span>
            {sensLevels.map((lv, i) => (
              <input
                key={i}
                className="num"
                style={{ width: 62 }}
                type="number"
                value={lv}
                onChange={(e) => {
                  const a = [...sensLevels];
                  a[i] = e.target.value === "" ? "" : +e.target.value;
                  setSensLevels(a);
                }}
              />
            ))}
          </div>
        </div>
        <div style={{ fontSize: 11.5, color: t.muted, marginBottom: 10, lineHeight: 1.45 }}>
          {tr(
            "Recalcula o indicador escolhido para cada nível da variável, mantendo o restante do projeto constante. Edite os níveis à direita.",
            "Recomputes the chosen indicator at each level of the variable, holding the rest of the project constant. Edit the levels on the right.",
          )}
        </div>
        <div style={{ height: 210 }}>
          <ResponsiveContainer>
            <BarChart data={sensPlot} margin={{ top: 8, right: 8, left: 12, bottom: 22 }}>
              <CartesianGrid stroke={t.lineSoft} vertical={false} />
              <XAxis
                dataKey="nivel"
                tick={{ fontSize: 11, fill: t.muted, fontFamily: t.fontM }}
                axisLine={{ stroke: t.line }}
                tickLine={false}
                label={{
                  value: sensVarLabel,
                  position: "insideBottom",
                  offset: -12,
                  style: { fontSize: 11, fill: t.muted, fontFamily: t.fontB },
                }}
              />
              <YAxis
                tick={{ fontSize: 10, fill: t.muted, fontFamily: t.fontM }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => riskTick(ris, v)}
                width={58}
                label={{
                  value: riskAxis(ris, cur),
                  angle: -90,
                  position: "insideLeft",
                  style: { fontSize: 11, fill: t.muted, fontFamily: t.fontB, textAnchor: "middle" },
                }}
              />
              <Tooltip
                formatter={(v, n, p) => [riskFmt(ris, p.payload.raw, cur, cx), ris.sh()]}
                labelFormatter={(l) => tr("Nível: ", "Level: ") + l}
                contentStyle={{ fontFamily: t.fontM, fontSize: 12, borderRadius: 8 }}
              />
              <ReferenceLine
                y={riskPlot(ris, ris.thr(M), cur, cx)}
                stroke={t.econ}
                strokeDasharray="4 3"
                label={{
                  value: tr("limiar ", "threshold ") + riskFmt(ris, ris.thr(M), cur, cx),
                  position: "right",
                  style: { fontSize: 9.5, fill: t.econ },
                }}
              />
              <Bar dataKey="v" radius={[4, 4, 0, 0]} maxBarSize={54}>
                {sensPlot.map((r, i) => (
                  <Cell key={i} fill={r.ok ? t.brand : t.gold} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

const rmBtn = {
  border: "none",
  background: "transparent",
  color: "#D2603A",
  cursor: "pointer",
  fontSize: 16,
  fontWeight: 700,
  lineHeight: 1,
};

function Pct({ share, maxShare }) {
  return (
    <span
      style={{
        display: "inline-block",
        minWidth: 46,
        textAlign: "center",
        padding: "2px 6px",
        borderRadius: 4,
        background: gradColor(share, maxShare),
        color: "#fff",
        fontFamily: t.fontM,
        fontSize: 11,
        fontWeight: 600,
      }}
    >
      {nBR(share, 1)}%
    </span>
  );
}

function TabRefs({ refs, setRefs }) {
  const set = (i, k, v) => setRefs(refs.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  return (
    <Card
      title={tr("Base bibliográfica", "Bibliographic base")}
      icon="◆"
      note={refs.length + " " + tr("referências", "references")}
    >
      <p style={{ fontSize: 12.5, color: t.muted, margin: "0 0 12px", lineHeight: 1.5 }}>
        {tr(
          "Referências que embasam os parâmetros e servem de base para novas análises. Constarão no relatório emitido pela plataforma.",
          "References that support the parameters and feed new analyses. They will appear in the platform's report.",
        )}
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.3fr 56px 2.2fr 1.6fr 24px",
          gap: 8,
          marginBottom: 6,
          fontSize: 11,
          color: t.muted,
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: ".04em",
        }}
      >
        <span>{tr("Autor(es)", "Author(s)")}</span>
        <span>{tr("Ano", "Year")}</span>
        <span>{tr("Título", "Title")}</span>
        <span>{tr("Fonte", "Source")}</span>
        <span />
      </div>
      {refs.map((r, i) => (
        <div
          key={i}
          style={{
            display: "grid",
            gridTemplateColumns: "1.3fr 56px 2.2fr 1.6fr 24px",
            gap: 8,
            alignItems: "center",
            marginBottom: 6,
          }}
        >
          <input
            className="num"
            style={{ textAlign: "left", fontFamily: t.fontB }}
            value={r.autor}
            onChange={(e) => set(i, "autor", e.target.value)}
          />
          <input
            className="num"
            style={{ textAlign: "left", fontFamily: t.fontB }}
            value={r.ano}
            onChange={(e) => set(i, "ano", e.target.value)}
          />
          <input
            className="num"
            style={{ textAlign: "left", fontFamily: t.fontB }}
            value={r.titulo}
            onChange={(e) => set(i, "titulo", e.target.value)}
          />
          <input
            className="num"
            style={{ textAlign: "left", fontFamily: t.fontB }}
            value={r.fonte}
            onChange={(e) => set(i, "fonte", e.target.value)}
          />
          <button onClick={() => setRefs(refs.filter((_, j) => j !== i))} style={rmBtn}>
            ×
          </button>
        </div>
      ))}
      <button
        className="btn"
        onClick={() => setRefs([...refs, { autor: "", ano: "", titulo: "", fonte: "" }])}
        style={{ background: t.brand, color: "#fff", marginTop: 6 }}
      >
        {"+ "}
        {tr("Adicionar referência", "Add reference")}
      </button>
    </Card>
  );
}

function defaultLevels(v, S) {
  if (v.levels) return [...v.levels];
  const base = v.get ? v.get(S) : getPath(S, v.path);
  const d = base * 0.15;
  return [base - 2 * d, base - d, base, base + d, base + 2 * d].map((x) => +x.toFixed(2));
}

function RepTable({ rows }) {
  return (
    <table style={{ marginBottom: 6 }}>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            <td style={{ fontFamily: t.fontB, color: t.muted }}>{r[0]}</td>
            <td style={{ fontWeight: 600 }}>{r[1]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Report({ S, M, refs, setRefs, cur, cx, dolarData, nomeAnalista, setNomeAnalista, selInd, onClose }) {
  const [refsOpen, setRefsOpen] = useState(false);
  const setRef = (idx, k, v) => setRefs(refs.map((r, j) => (j === idx ? { ...r, [k]: v } : r)));
  const hoje = new Date().toLocaleDateString(locale(), { day: "2-digit", month: "2-digit", year: "numeric" });
  const totInv = M.investTotal || 1;
  const totCusto = M.custoPie.reduce((a, e) => a + e.value, 0) || 1;
  const esc = ESCALON.find((e) => e.id === S.zoo.escalonamento) || ESCALON[0];
  const abnt = (r) =>
    `${(r.autor || "").toUpperCase()}. ${r.titulo || ""}. ${r.fonte || ""}${r.ano ? ", " + r.ano : ""}.`
      .replace(/\.\.+/g, ".")
      .replace(/\?\./g, "?") + (r.doi ? " DOI: " + r.doi + "." : "");
  const inds = indicatorList(M, cur, cx);
  const sel = selInd || {};
  const selCount = inds.filter((x) => sel[x.id]).length;
  const showInd = (x) => (selCount > 0 ? sel[x.id] : true);
  const viavel = M.vpl >= 0 && M.tir != null && M.tir >= M.tma;
  const i = M.ind;
  return (
    <div
      className="report-area"
      style={{ position: "fixed", inset: 0, background: "#fff", zIndex: 100, overflow: "auto" }}
    >
      <div className="print-header">
        <Logo size={15} />
        <span>
          {"AquaValis · "}
          {tr("Relatório de Viabilidade", "Viability Report")}
          {" · LCB Research & Innovation"}
        </span>
      </div>
      <div
        className="no-print"
        style={{
          position: "sticky",
          top: 0,
          background: t.brandDeep,
          color: "#fff",
          padding: "10px 20px",
          display: "flex",
          gap: 12,
          alignItems: "center",
          zIndex: 2,
          flexWrap: "wrap",
        }}
      >
        <b style={{ fontFamily: t.fontD }}>{tr("Relatório", "Report")}</b>
        <input
          placeholder={tr("Nome do analista", "Analyst name")}
          value={nomeAnalista}
          onChange={(e) => setNomeAnalista(e.target.value)}
          style={{
            padding: "6px 9px",
            borderRadius: 7,
            border: "none",
            fontFamily: t.fontB,
            fontSize: 13,
            minWidth: 220,
          }}
        />
        <span style={{ fontSize: 10.5, color: "rgba(255,255,255,.65)", maxWidth: 240, lineHeight: 1.3 }}>
          {tr(
            "Na caixa de impressão, escolha “Salvar como PDF” (destino).",
            "In the print dialog, choose “Save as PDF” (destination).",
          )}
        </span>
        <button
          className="btn"
          onClick={() => setRefsOpen((o) => !o)}
          style={{
            background: refsOpen ? "#fff" : "transparent",
            color: refsOpen ? t.brand : "#fff",
            border: "1px solid rgba(255,255,255,.3)",
            marginLeft: "auto",
          }}
        >
          {tr("Referências", "References")}
        </button>
        <button
          className="btn"
          onClick={() => window.print()}
          style={{ background: t.gold, color: "#fff", fontWeight: 600 }}
        >
          {"⬇ "}
          {tr("Baixar PDF", "Download PDF")}
        </button>
        <button
          className="btn"
          onClick={onClose}
          style={{ background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,.3)" }}
        >
          {tr("Fechar", "Close")}
        </button>
      </div>
      {refsOpen && (
        <div
          className="no-print"
          style={{ background: t.surfaceAlt, borderBottom: `1px solid ${t.line}`, padding: "12px 20px" }}
        >
          <div style={{ fontFamily: t.fontD, fontWeight: 600, fontSize: 12.5, color: t.brand, marginBottom: 8 }}>
            {tr(
              "Base bibliográfica (aparece na seção 7 do relatório)",
              "Bibliographic base (appears in report section 7)",
            )}
          </div>
          {refs.map((r, idx) => (
            <div
              key={idx}
              style={{
                display: "grid",
                gridTemplateColumns: "1.6fr .5fr 3fr 2fr auto",
                gap: 6,
                marginBottom: 6,
                alignItems: "center",
              }}
            >
              <input
                className="num"
                style={{ textAlign: "left", fontFamily: t.fontB }}
                placeholder={tr("Autor", "Author")}
                value={r.autor}
                onChange={(e) => setRef(idx, "autor", e.target.value)}
              />
              <input
                className="num"
                style={{ textAlign: "left", fontFamily: t.fontB }}
                placeholder={tr("Ano", "Year")}
                value={r.ano}
                onChange={(e) => setRef(idx, "ano", e.target.value)}
              />
              <input
                className="num"
                style={{ textAlign: "left", fontFamily: t.fontB }}
                placeholder={tr("Título", "Title")}
                value={r.titulo}
                onChange={(e) => setRef(idx, "titulo", e.target.value)}
              />
              <input
                className="num"
                style={{ textAlign: "left", fontFamily: t.fontB }}
                placeholder={tr("Fonte", "Source")}
                value={r.fonte}
                onChange={(e) => setRef(idx, "fonte", e.target.value)}
              />
              <button onClick={() => setRefs(refs.filter((_, j) => j !== idx))} style={rmBtn}>
                ×
              </button>
            </div>
          ))}
          <button
            className="btn"
            onClick={() => setRefs([...refs, { autor: "", ano: "", titulo: "", fonte: "" }])}
            style={{ background: t.brand, color: "#fff", marginTop: 4 }}
          >
            {"+ "}
            {tr("Adicionar referência", "Add reference")}
          </button>
        </div>
      )}
      <div className="rep" style={{ maxWidth: 820, margin: "0 auto", padding: "28px 44px 60px" }}>
        <div className="cover rep-page" style={{ textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
            <Logo size={96} />
          </div>
          <div style={{ fontFamily: t.fontD, fontWeight: 700, fontSize: 26, color: t.brand }}>AquaValis</div>
          <div
            style={{
              fontSize: 11.5,
              color: t.muted,
              marginBottom: 44,
              maxWidth: 460,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            {tr(
              "Plataforma de avaliação da viabilidade econômico-financeira de projetos aquícolas",
              "Platform for economic-financial viability assessment of aquaculture projects",
            )}
            {" · v"}
            {VERSION}
          </div>
          <div
            style={{
              fontFamily: t.fontD,
              fontWeight: 600,
              fontSize: 20,
              margin: "0 auto 10px",
              maxWidth: 560,
              lineHeight: 1.3,
            }}
          >
            {tr(
              "Relatório de Avaliação de Viabilidade Econômico-Financeira",
              "Economic-Financial Viability Assessment Report",
            )}
          </div>
          <div style={{ fontSize: 14, color: t.ink, marginBottom: 44 }}>
            {trL(S.nome)}
            {" · "}
            {trL(S.tipo)}
          </div>
          <div style={{ fontSize: 13, color: t.muted, lineHeight: 1.9 }}>
            <div>
              <b style={{ color: t.ink }}>{tr("Analista", "Analyst")}:</b> {nomeAnalista || "—"}
            </div>
            <div>
              <b style={{ color: t.ink }}>{tr("Data da elaboração", "Date")}:</b> {hoje}
            </div>
            <div>
              <b style={{ color: t.ink }}>{tr("Plataforma", "Platform")}:</b>
              {" AquaValis v"}
              {VERSION}
            </div>
          </div>
        </div>
        <h2>
          {"1. "}
          {tr("Identificação do projeto", "Project identification")}
        </h2>
        <RepTable
          rows={[
            [tr("Sistema de produção", "Production system"), trL(S.nome)],
            [tr("Tipo de produção", "Production type"), trL(S.tipo)],
            [tr("Fase de cultivo", "Culture phase"), S.fase ? trL(S.fase) : "—"],
            [tr("Base de estocagem", "Stocking basis"), nBR(M.baseTotal) + " " + S.unidade],
            [tr("Horizonte de análise", "Analysis horizon"), M.N + " " + tr("anos", "years")],
            [tr("Câmbio de referência", "Reference exchange"), "R$ " + nBR(cx, 4) + "/US$ (" + dolarData + ")"],
          ]}
        />
        <h2>
          {"2. "}
          {tr("Premissas zootécnicas", "Zootechnical assumptions")}
        </h2>
        <RepTable
          rows={[
            [tr("Escalonamento", "Staggering"), esc.label()],
            [tr("Duração do ciclo", "Cycle duration"), nBR(S.zoo.cicloDias) + " " + tr("dias", "days")],
            [tr("Ciclos por ano", "Cycles per year"), nBR(M.ciclosAno, 2)],
            [
              tr("Peso inicial → final", "Initial → final weight"),
              nBR(S.zoo.pesoInicial, 4) + " → " + nBR(S.zoo.pesoFinal, 2) + " kg",
            ],
            [tr("Mortalidade", "Mortality"), nBR(S.zoo.mortalidade) + "%"],
            [tr("FCA", "FCR"), nBR(S.zoo.fca, 1)],
            [
              tr("Ração calculada sobre", "Feed computed on"),
              S.zoo.racaoBase === "final" ? tr("biomassa final", "final biomass") : tr("ganho de peso", "weight gain"),
            ],
            [
              tr("Rampa de produção", "Production ramp"),
              M.rampaAtiva && M.rampaArr
                ? M.rampaArr.map((r) => nBR(r * 100, 0) + "%").join(" → ")
                : tr("desativada", "off"),
            ],
            [tr("Base do fluxo de caixa", "Cash-flow basis"), trL(M.fluxoBaseLabel)],
            [tr("Produção anual", "Annual production"), nBR(M.producao) + " kg"],
          ]}
        />
        <h2>
          {"3. "}
          {tr("Investimento", "Investment")}
        </h2>
        <table>
          <thead>
            <tr>
              <th>{tr("Item", "Item")}</th>
              <th>{tr("Qtd.", "Qty")}</th>
              <th>{tr("Unidade", "Unit")}</th>
              <th>{tr("Valor unitário", "Unit value")}</th>
              <th>{tr("Valor total", "Total value")}</th>
              <th>%</th>
            </tr>
          </thead>
          <tbody>
            {S.invest.map((it, k) => {
              const nU = S.zoo.nUnidades || 1;
              const ev = invTotal(it, nU, cx);
              const q = invQtd(it) * (it.porUnidade ? nU : 1);
              return (
                <tr key={k}>
                  <td>{trL(it.nome)}</td>
                  <td>{invQtdFmt(q)}</td>
                  <td>{unidadeItem(it)}</td>
                  <td>{money(emUSD(it, "v", cx), cur, cx, 2)}</td>
                  <td>{money(ev, cur, cx, 2)}</td>
                  <td>{nBR((ev / totInv) * 100, 1)}%</td>
                </tr>
              );
            })}
            {S.proLabore && S.proLabore.incluir && (
              <tr>
                <td>{tr("Pró-labore do analista", "Analyst owner's draw")}</td>
                <td>1</td>
                <td>{tr("Serviço", "Service")}</td>
                <td>{money(M.proLab, cur, cx, 2)}</td>
                <td>{money(M.proLab, cur, cx, 2)}</td>
                <td>{nBR((M.proLab / totInv) * 100, 1)}%</td>
              </tr>
            )}
            <tr style={{ fontWeight: 700 }}>
              <td>{tr("Total", "Total")}</td>
              <td />
              <td />
              <td />
              <td>{money(M.investTotal, cur, cx, 2)}</td>
              <td>100%</td>
            </tr>
          </tbody>
        </table>
        <h2>
          {"4. "}
          {tr("Custos de produção", "Production costs")}
        </h2>
        <table>
          <thead>
            <tr>
              <th>{tr("Componente", "Component")}</th>
              <th>{tr("Valor/ano", "Value/yr")}</th>
              <th>%</th>
            </tr>
          </thead>
          <tbody>
            {M.custoPie.map((e, i2) => (
              <tr key={i2}>
                <td>{e.name}</td>
                <td>{money(e.value, cur, cx)}</td>
                <td>{nBR((e.value / totCusto) * 100, 1)}%</td>
              </tr>
            ))}
            <tr style={{ fontWeight: 700 }}>
              <td>
                {"COE — "}
                {tr("Custo Operacional Efetivo", "Effective Operating Cost")}
              </td>
              <td>{money(M.coe, cur, cx)}</td>
              <td />
            </tr>
            <tr style={{ fontWeight: 700 }}>
              <td>
                {"COT — "}
                {tr("Custo Operacional Total", "Total Operating Cost")}
              </td>
              <td>{money(M.cot, cur, cx)}</td>
              <td />
            </tr>
            <tr style={{ fontWeight: 700, color: t.brand }}>
              <td>
                {"CTP — "}
                {tr("Custo Total da Produção", "Total Production Cost")}
              </td>
              <td>{money(M.ctp, cur, cx)}</td>
              <td>100%</td>
            </tr>
          </tbody>
        </table>
        <div style={{ height: 200, margin: "8px 0" }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie data={M.custoPie} dataKey="value" nameKey="name" innerRadius={44} outerRadius={78} paddingAngle={2}>
                {M.custoPie.map((e, i2) => (
                  <Cell key={i2} fill={CHART_COLORS[i2 % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => money(v, cur, cx)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <h2>
          {"5. "}
          {tr("Resultados", "Results")}
        </h2>
        <p>
          {tr("O projeto apresenta VPL de ", "The project shows an NPV of ")}
          <b>{money(M.vpl, cur, cx)}</b>
          {tr(" e TIR de ", " and IRR of ")}
          <b>{pctTIR(M.tir)}</b>
          {tr(", para um horizonte de ", ", over a horizon of ")}
          {M.N}
          {tr(" anos e TMA de ", " years and a MAR of ")}
          {pct(M.tma)}
          {". "}
          {tr("O payback ocorre em ", "Payback occurs in ")}
          <b>{M.pb == null ? "—" : nBR(M.pb, 2) + tr(" anos", " years")}</b>
          {tr(". O resultado líquido anual é ", ". Annual net result is ")}
          <b>{money(M.resultado, cur, cx)}</b>
          {tr(", com margens brutas de ", ", with gross margins of ")}
          {nBR(i.mbCoe, 1)}
          {"% "}
          {tr("sobre o COE, ", "on the EOC, ")}
          {nBR(i.mbCot, 1)}
          {"% "}
          {tr("sobre o COT e ", "on the TOC and ")}
          {nBR(i.mbCtp, 1)}
          {"% "}
          {tr("sobre o CTP", "on the TPC")}
          {tr(
            ". O ponto de nivelamento na base adotada no fluxo de caixa (",
            ". The break-even point on the basis adopted for the cash flow (",
          )}
          {M.fluxoBaseLabel}
          {tr(") é de ", ") is ")}
          {nBR(i.pnAno)}
          {" kg/"}
          {tr("ano", "yr")}.
        </p>
        <p
          className="rep-block"
          style={{
            background: viavel ? "rgba(95,191,155,.12)" : "rgba(210,96,58,.10)",
            borderLeft: `3px solid ${viavel ? t.pos : t.neg}`,
            padding: "8px 12px",
            borderRadius: 6,
          }}
        >
          <b>{tr("Leitura de viabilidade: ", "Viability reading: ")}</b>
          {viavel
            ? tr(
                "nos parâmetros informados, o projeto é economicamente viável — o VPL é positivo e a TIR supera a TMA.",
                "under the given assumptions, the project is economically viable — NPV is positive and IRR exceeds the MAR.",
              )
            : tr(
                "nos parâmetros informados, o projeto não alcança a viabilidade na TMA adotada — o VPL é negativo e/ou a TIR fica abaixo da TMA.",
                "under the given assumptions, the project does not reach viability at the adopted MAR — NPV is negative and/or IRR is below the MAR.",
              )}{" "}
          {i.ivpCicloAbs >= 0
            ? tr("O ponto de nivelamento (base ", "Break-even (") +
              trL(M.fluxoBaseLabel) +
              tr(
                ") situa-se abaixo da produção estimada — Índice de Viabilidade da Produtividade positivo (+",
                " basis) is below estimated production — positive Productivity Viability Index (+",
              ) +
              nBR(i.ivpCicloAbs) +
              tr(" kg/ciclo), sinal favorável.", " kg/cycle), a favorable sign.")
            : tr("O ponto de nivelamento (base ", "Break-even (") +
              trL(M.fluxoBaseLabel) +
              tr(
                ") situa-se acima da produção estimada — Índice de Viabilidade da Produtividade negativo (",
                " basis) is above estimated production — negative Productivity Viability Index (",
              ) +
              nBR(i.ivpCicloAbs) +
              tr(
                " kg/ciclo): a produção não cobre o custo adotado como base do fluxo.",
                " kg/cycle): production does not cover the cost adopted as the cash-flow basis.",
              )}
        </p>
        {!tirExibivel(M.tir) && <p style={{ fontSize: 11.5 }}>{notaNC()}</p>}
        <div style={{ display: "flex", gap: 16 }}>
          <table style={{ flex: 1 }}>
            <thead>
              <tr>
                <th>{tr("Financeiro", "Financial")}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>VPL</td>
                <td>{money(M.vpl, cur, cx)}</td>
              </tr>
              <tr>
                <td>VPLa</td>
                <td>{money(M.vpla, cur, cx)}</td>
              </tr>
              <tr>
                <td>TIR</td>
                <td>{pctTIR(M.tir)}</td>
              </tr>
              <tr>
                <td>TIRm</td>
                <td>{pct(M.tirm)}</td>
              </tr>
              <tr>
                <td>RBC</td>
                <td>{nBR(M.rbc, 2)}</td>
              </tr>
              <tr>
                <td>Payback</td>
                <td>{M.pb == null ? "—" : nBR(M.pb, 2)}</td>
              </tr>
            </tbody>
          </table>
          <table style={{ flex: 1 }}>
            <thead>
              <tr>
                <th>{tr("Econômico", "Economic")}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{tr("Receita bruta", "Gross revenue")}</td>
                <td>{money(M.rb, cur, cx)}</td>
              </tr>
              <tr>
                <td>EBITDA ({nBR(M.margemEbitda, 1)}%)</td>
                <td>{money(M.ebitda, cur, cx)}</td>
              </tr>
              <tr>
                <td>{tr("Resultado (RB−CTP)", "Net result (GR−TPC)")}</td>
                <td>{money(M.resultado, cur, cx)}</td>
              </tr>
              <tr>
                <td>{tr("Margem bruta s/ COE", "Gross margin on EOC")}</td>
                <td>{nBR(i.mbCoe, 1)}%</td>
              </tr>
              <tr>
                <td>{tr("Margem bruta s/ COT", "Gross margin on TOC")}</td>
                <td>{nBR(i.mbCot, 1)}%</td>
              </tr>
              <tr>
                <td>{tr("Margem bruta s/ CTP", "Gross margin on TPC")}</td>
                <td>{nBR(i.mbCtp, 1)}%</td>
              </tr>
              <tr>
                <td>{tr("Índice de lucrat.", "Profitability idx")}</td>
                <td>{nBR(i.ilNova, 1)}%</td>
              </tr>
              <tr>
                <td>{tr("PN/ano s/ COE", "BE/yr on EOC")}</td>
                <td>
                  {nBR(i.pnCoeA)}
                  {" kg"}
                </td>
              </tr>
              <tr>
                <td>{tr("PN/ano s/ COT", "BE/yr on TOC")}</td>
                <td>
                  {nBR(i.pnCotA)}
                  {" kg"}
                </td>
              </tr>
              <tr>
                <td>{tr("PN/ano s/ CTP", "BE/yr on TPC")}</td>
                <td>
                  {nBR(i.pnCtpA)}
                  {" kg"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div style={{ height: 210, margin: "10px 0" }}>
          <ResponsiveContainer>
            <ComposedChart data={M.rows}>
              <CartesianGrid stroke={t.lineSoft} vertical={false} />
              <XAxis dataKey="ano" tick={{ fontSize: 10, fill: t.muted }} />
              <YAxis
                tick={{ fontSize: 9, fill: t.muted }}
                tickFormatter={(v) => (cur === "BRL" ? v * cx : v) / 1e3 + "k"}
                width={40}
              />
              <Tooltip formatter={(v) => money(v, cur, cx)} />
              <ReferenceLine y={0} stroke={t.faint} />
              <Bar dataKey="cf" maxBarSize={24}>
                {M.rows.map((r, i2) => (
                  <Cell key={i2} fill={r.cf < 0 ? t.neg : t.pos} />
                ))}
              </Bar>
              <Line dataKey="cum" stroke={t.brand} strokeWidth={2} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <div style={{ fontFamily: t.fontD, fontWeight: 600, fontSize: 13, color: t.brand, margin: "16px 0 6px" }}>
          {"5.1 "}
          {tr("Indicadores selecionados", "Selected indicators")}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
          {GRUPOS_IND.map(([gid, glabel]) => {
            const gi = inds.filter((x) => x.grupo === gid && showInd(x));
            if (!gi.length) return null;
            return (
              <div key={gid} className="rep-block" style={{ marginBottom: 8, breakInside: "avoid" }}>
                <div
                  style={{
                    fontFamily: t.fontB,
                    fontWeight: 600,
                    fontSize: 11,
                    color: t.ink,
                    textTransform: "uppercase",
                    letterSpacing: ".03em",
                    margin: "6px 0 2px",
                  }}
                >
                  {glabel()}
                </div>
                <table>
                  <tbody>
                    {gi.map((x) => (
                      <tr key={x.id}>
                        <td>
                          {x.label}
                          {x.sub ? " (" + trF(x.sub) + ")" : ""}
                        </td>
                        <td>{x.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}
        </div>
        <div
          className="rep-block"
          style={{
            fontSize: 11,
            color: t.muted,
            marginTop: 8,
            lineHeight: 1.5,
            background: t.surfaceAlt,
            padding: "8px 12px",
            borderRadius: 6,
          }}
        >
          <b>
            {tr(
              "Interpretação do Índice de Viabilidade da Produtividade (IVP): ",
              "Productivity Viability Index (PVI) interpretation: ",
            )}
          </b>
          {tr(
            "no índice absoluto (PE − PN), valores positivos indicam o ponto de nivelamento abaixo da produção estimada — a produção cobre o custo total com folga (favorável); valores negativos indicam o ponto de nivelamento acima da produção estimada — a produção é insuficiente para cobrir o custo total. No índice relativo (PN/PE), valores abaixo de 1 são favoráveis.",
            "in the absolute index (EP − BE), positive values mean break-even is below estimated production — output covers total cost with a margin (favorable); negative values mean break-even is above estimated production — output is insufficient to cover total cost. In the relative index (BE/EP), values below 1 are favorable.",
          )}
        </div>
        <h2>
          {"6. "}
          {tr("Metodologia e validação", "Methodology and validation")}
        </h2>
        <p>
          {tr(
            "Os indicadores seguem o fluxo de caixa descontado (VPL, VPLa, TIR, TIRm, RBC e payback) e os índices econômicos de rentabilidade (margem bruta, índice de lucratividade, ponto de nivelamento e índice de viabilidade da produtividade). A margem bruta é medida sobre o custo — MB = (RB − custo) ÷ custo × 100 — e é apresentada nos três níveis (COE, COT e CTP), assim como o ponto de nivelamento (PN = custo ÷ preço). O índice de lucratividade é medido sobre a receita: IL = LO ÷ RB × 100, com LO = RB − COT. A base de cálculo do COE, COT e CTP é o ciclo produtivo; o fluxo de caixa anual multiplica o custo do ciclo pelo número de ciclos por ano, tomando como base o custo selecionado pelo analista (COT ou CTP). O caso-base do viveiro escavado foi aferido com Castilho-Barros et al. (2020), no cenário de 3 ha e peixes de 700 g: com um ciclo por ano, sem rampa de produção e com o fluxo de caixa sobre o CTP, a plataforma reproduz a receita bruta, o CTP, o resultado, a TIR, a TIRm, o VPL e o payback publicados com diferença inferior a 0,1%. Essa aferição não se estende aos demais sistemas nem a análises com premissas diferentes. As demais referências da base bibliográfica embasam parâmetros e servem de balizadores para a interpretação dos resultados pelo analista.",
            "Indicators follow discounted cash flow (NPV, ANPV, IRR, MIRR, BCR and payback) and economic profitability indices (gross margin, profitability index and break-even). The earthen pond base case was checked against Castilho-Barros et al. (2020), in the scenario with 3 ha and 700 g fish: with one cycle per year, no production ramp and the cash flow based on the TPC, the platform reproduces the published gross revenue, TPC, net result, IRR, MIRR, NPV and payback within 0.1%. This check does not extend to the other systems or to analyses with different assumptions. The other references support parameters and guide the analyst's interpretation.",
          )}
        </p>
        <h2>
          {"7. "}
          {tr("Referências", "References")}
        </h2>
        {refs.length === 0 ? (
          <p style={{ color: t.faint }}>{tr("Nenhuma referência cadastrada.", "No references registered.")}</p>
        ) : (
          refs.map((r, i2) => (
            <p key={i2} style={{ marginBottom: 6, fontSize: 12 }}>
              {abnt(r)}
            </p>
          ))
        )}
        <div style={{ marginTop: 30, paddingTop: 12, borderTop: `1px solid ${t.line}`, fontSize: 10, color: t.faint }}>
          {tr("Documento gerado pela plataforma AquaValis v", "Document generated by AquaValis v")}
          {VERSION}
          {" · "}
          {hoje}
          {" · "}
          {tr("valores em", "values in")} {cur === "BRL" ? "R$" : "US$"}.
        </div>
      </div>
    </div>
  );
}

function CostRow({ label, desc, value, strong }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        padding: "7px 0",
        borderTop: `2px solid ${strong ? t.brand : t.line}`,
        marginTop: 3,
      }}
    >
      <span>
        <b style={{ fontFamily: t.fontD, fontSize: 13.5, color: strong ? t.brand : t.ink }}>{label}</b>
        {"  "}
        <span style={{ fontSize: 11, color: t.muted }}>{desc}</span>
      </span>
      <span style={{ fontFamily: t.fontM, fontSize: 14, fontWeight: 700, color: strong ? t.brand : t.ink }}>
        {value}
      </span>
    </div>
  );
}

function CostSub({ label, value }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "3px 0 3px 14px" }}>
      <span style={{ fontSize: 12, color: t.muted }}>{label}</span>
      <span style={{ fontFamily: t.fontM, fontSize: 12.5, color: t.ink }}>{value}</span>
    </div>
  );
}

function Logo({ size = 32 }) {
  return (
    <img
      src={LOGO_SRC}
      alt={"LCB Research & Innovation"}
      width={size}
      height={size}
      style={{ borderRadius: 8, display: "block", objectFit: "cover", boxShadow: "0 1px 3px rgba(0,0,0,.25)" }}
    />
  );
}

function TabArtigos({ S, M, cur, cx, refs, setRefs }) {
  const [escopo, setEscopo] = useState("perto");
  const [origem, setOrigem] = useState("todas");
  const [busca, setBusca] = useState("");
  const lista = ARTIGOS.map((a) => ({ a, p: proximidade(a, S) })).sort(
    (x, y) => y.p.pontos - x.p.pontos || +y.a.ano - +x.a.ano,
  );
  const nPerto = lista.filter((x) => x.p.perto).length;
  const limpo = (x) =>
    String(x)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const termo = limpo(busca.trim());
  const vis = lista.filter(
    ({ a, p }) =>
      (escopo === "todos" || p.perto) &&
      (origem === "todas" || (origem === "nac") === a.nac) &&
      (!termo || limpo([a.titulo, a.autor, a.ano, a.per, a.doi, relArtigo(a)].join(" ")).includes(termo)),
  );
  // Valor da avaliação atual para cada indicador citado nos artigos
  const seus = {
    tir: [tr("TIR", "IRR"), pctTIR(M.tir)],
    tirm: [tr("TIRm", "MIRR"), pct(M.tirm)],
    vpl: [tr("VPL", "NPV"), money(M.vpl, cur, cx)],
    pb: ["Payback", M.pb == null ? "—" : nBR(M.pb, 2) + " " + tr("anos", "yrs")],
    rbc: [tr("RBC", "BCR"), nBR(M.rbc, 2)],
    custo: [trF("COT/kg"), money(M.ind.cotUn, cur, cx, 2)],
    mb: [tr("Margem bruta s/ COT", "Gross margin on TOC"), nBR(M.ind.mbCot, 1) + "%"],
    il: [tr("IL", "PI"), nBR(M.ind.ilNova, 1) + "%"],
    lo: [trF("LO/kg"), money(M.ind.loUnid, cur, cx, 2)],
    fca: [tr("FCA", "FCR"), nBR(S.zoo.fca, 2)],
    racao: [tr("Ração no COT", "Feed in TOC"), nBR(M.cot ? (M.cRacao / M.cot) * 100 : 0, 0) + "%"],
    tma: [tr("TMA", "MAR"), pct(M.tma)],
    risco: [tr("Risco", "Risk"), tr("ver Monte Carlo em Resultados", "see Monte Carlo in Results")],
  };
  const naLista = (a) => refs.some((r) => r.doi === a.doi);
  const alternar = (a) =>
    setRefs(
      naLista(a)
        ? refs.filter((r) => r.doi !== a.doi)
        : [
            ...refs,
            { autor: a.autor, ano: a.ano, titulo: a.titulo, fonte: a.per + (a.vol ? ", " + a.vol : ""), doi: a.doi },
          ],
    );
  const chip = { fontSize: 10.5, padding: "2px 7px", borderRadius: 5, whiteSpace: "nowrap" };
  return (
    <Card
      title={tr("Artigos para comparar com a sua avaliação", "Papers to compare with your assessment")}
      icon="◆"
      note={vis.length + " " + tr("de", "of") + " " + ARTIGOS.length}
    >
      <p style={{ fontSize: 12.5, color: t.muted, margin: "0 0 12px", lineHeight: 1.55 }}>
        {tr(
          "Sugestões ordenadas pela proximidade com a avaliação atual (tipo de produção, espécie e sistema). Compare de preferência taxas e índices, como TIR, payback, FCA e margens: valores em dinheiro são de outros anos, cotações e escalas. Confira também se o artigo mede a margem sobre o custo ou sobre a receita.",
          "Suggestions sorted by closeness to the current assessment (production type, species and system). Prefer comparing rates and ratios, such as IRR, payback, FCR and margins: money values come from other years, exchange rates and scales. Also check whether the paper measures margin on cost or on revenue.",
        )}
      </p>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginBottom: 6 }}>
        <select value={escopo} onChange={(e) => setEscopo(e.target.value)}>
          <option value="perto">
            {tr("Mais próximos desta avaliação", "Closest to this assessment")} ({nPerto})
          </option>
          <option value="todos">
            {tr("Todos os artigos", "All papers")} ({ARTIGOS.length})
          </option>
        </select>
        <select value={origem} onChange={(e) => setOrigem(e.target.value)}>
          <option value="todas">
            {tr("Periódicos nacionais e internacionais", "Brazilian and international journals")}
          </option>
          <option value="nac">{tr("Só periódicos nacionais", "Brazilian journals only")}</option>
          <option value="int">{tr("Só periódicos internacionais", "International journals only")}</option>
        </select>
        <input
          className="num"
          style={{ textAlign: "left", fontFamily: t.fontB, width: 260 }}
          placeholder={tr("Buscar por espécie, autor, periódico…", "Search species, author, journal…")}
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>
      {vis.length === 0 && (
        <div style={{ fontSize: 12.5, color: t.faint, padding: "14px 0" }}>
          {tr("Nenhum artigo com esses filtros.", "No papers match these filters.")}
        </div>
      )}
      {vis.map(({ a, p }) => (
        <div key={a.id} style={{ borderTop: `1px solid ${t.lineSoft}`, padding: "12px 0" }}>
          <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 13.5, lineHeight: 1.4 }}>{a.titulo}</div>
              <div style={{ fontSize: 12, color: t.muted, margin: "3px 0 6px", lineHeight: 1.5 }}>
                {a.autor} · <b style={{ color: t.ink }}>{a.ano}</b> · <i>{a.per}</i>
                {a.vol ? ", " + a.vol : ""}
                {" · "}
                <a
                  href={"https://doi.org/" + a.doi}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: t.brand, overflowWrap: "anywhere" }}
                >
                  DOI {a.doi}
                </a>
              </div>
            </div>
            <button
              className="btn"
              onClick={() => alternar(a)}
              style={{
                flexShrink: 0,
                background: naLista(a) ? t.brand : t.surface,
                color: naLista(a) ? "#fff" : t.brand,
                border: `1px solid ${naLista(a) ? t.brand : t.line}`,
                fontSize: 11,
              }}
            >
              {naLista(a) ? tr("✓ No relatório", "✓ In report") : tr("+ Citar no relatório", "+ Cite in report")}
            </button>
          </div>
          <div style={{ fontSize: 12.5, lineHeight: 1.55 }}>{relArtigo(a)}</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginTop: 7 }}>
            <span style={{ ...chip, background: t.surfaceAlt, color: t.muted, border: `1px solid ${t.line}` }}>
              {a.nac
                ? tr("periódico nacional", "Brazilian journal")
                : tr("periódico internacional", "international journal")}
            </span>
            {p.motivos.map((m) => (
              <span key={m} style={{ ...chip, background: "rgba(20,184,166,.14)", color: t.brand }}>
                {m}
              </span>
            ))}
            {a.ind.length > 0 && (
              <span style={{ fontSize: 11.5, color: t.muted, marginLeft: 4 }}>
                {tr("Seu resultado: ", "Your result: ")}
                {a.ind.map((k, i) => (
                  <span key={k}>
                    {i > 0 ? " · " : ""}
                    {seus[k][0]} <b style={{ color: t.ink, fontFamily: t.fontM, fontWeight: 600 }}>{seus[k][1]}</b>
                  </span>
                ))}
              </span>
            )}
          </div>
        </div>
      ))}
    </Card>
  );
}

function TabComparar({ cur, cx }) {
  const [harmonizar, setHarmonizar] = useState(true);
  const [precoComp, setPrecoComp] = useState({ v: 1.7 });
  const IDS = ["viveiro", "tanquerede", "bioflocos"];
  const COLORS = { viveiro: t.brand, tanquerede: t.gold, bioflocos: t.accent };
  const res = useMemo(
    () =>
      IDS.map((id) => {
        const S = clone(SYSTEMS[id]);
        // Mesma régua para todos: rampa, base do fluxo e itens opcionais do CTP são os do padrão da plataforma.
        S.params = { ...S.params, rampaAtiva: PARAMS.rampaAtiva, fluxoBase: PARAMS.fluxoBase };
        S.ctp = { ...CTP_CFG };
        S.custeio = { ...CUSTEIO_CFG };
        if (harmonizar) S.receita.precoProduto = emUSD(precoComp, "v", cx);
        const M = compute(S);
        return { id, nome: S.nome, status: S.status, precoUsado: S.receita.precoProduto, M, i: M.ind };
      }),
    [harmonizar, precoComp, cx],
  );
  const stLabel = (s) =>
    s === "calibrado"
      ? tr("caso-base calibrado", "calibrated base case")
      : s === "literatura"
        ? tr("parâmetros de literatura", "literature parameters")
        : tr("template", "template");
  const stColor = (s) => (s === "calibrado" ? t.econ : s === "literatura" ? t.gold : t.faint);
  const linhas = [
    { grupo: tr("Escala e estrutura", "Scale and structure") },
    { l: tr("Produção", "Production") + " (kg/" + tr("ano", "yr") + ")", f: (r) => nBR(r.M.producao) },
    { l: tr("Investimento total", "Total investment"), f: (r) => money(r.M.investTotal, cur, cx) },
    { l: tr("Custo operacional total (COT/ano)", "Total operating cost (TOC/yr)"), f: (r) => money(r.M.cot, cur, cx) },
    { l: tr("Preço de venda", "Sale price") + " (" + csym(cur) + "/kg)", f: (r) => money(r.precoUsado, cur, cx, 2) },
    { l: tr("Receita bruta (RB/ano)", "Gross revenue (GR/yr)"), f: (r) => money(r.M.rb, cur, cx) },
    { grupo: tr("Eficiência — independe da escala", "Efficiency — scale-independent") },
    {
      l: tr("Custo médio", "Average cost") + " (" + csym(cur) + "/kg)",
      f: (r) => money(r.M.custoMedio, cur, cx, 2),
      key: true,
    },
    { l: tr("Margem bruta s/ COT", "Gross margin on TOC"), f: (r) => nBR(r.i.mbCot, 1) + "%", key: true },
    {
      l: tr("Índice de lucratividade (IL)", "Profitability index (PI)"),
      f: (r) => nBR(r.i.ilNova, 1) + "%",
      key: true,
    },
    { l: "TIR", f: (r) => pctTIR(r.M.tir), key: true },
    { l: "TIRm", f: (r) => pct(r.M.tirm) },
    { l: tr("Payback", "Payback"), f: (r) => (r.M.pb == null ? "—" : nBR(r.M.pb, 2) + " " + tr("anos", "yr")) },
    { l: "RBC", f: (r) => nBR(r.M.rbc, 2) },
    { l: "VPL", f: (r) => money(r.M.vpl, cur, cx), key: true },
  ];
  const chartData = res.map((r) => ({
    nome: trL(r.nome).replace(" (BFT)", ""),
    TIR: tirExibivel(r.M.tir) ? +(r.M.tir * 100).toFixed(1) : null,
    "MB s/COT": +r.i.mbCot.toFixed(1),
    IL: +r.i.ilNova.toFixed(1),
  }));
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <Card
        title={tr("Comparação de sistemas de produção", "Production systems comparison")}
        icon="◆"
        note={tr("tilápia · casos-base", "tilapia · base cases")}
      >
        <p style={{ fontSize: 12.5, color: t.muted, margin: "0 0 12px", lineHeight: 1.5 }}>
          {tr(
            "Compara os casos-base de viveiro escavado, tanque-rede e bioflocos para o mesmo produto (tilápia). Para ser justa, usa a mesma TMA, horizonte, câmbio, rampa de produção e base do fluxo de caixa (COT) e, opcionalmente, o mesmo preço de venda. Por isso, os valores do viveiro aqui diferem dos exibidos na aba Resultados. Ciclos por ano e mão de obra seguem cada caso-base: o viveiro paga salários só durante o ciclo; os demais, o ano inteiro.",
            "Compares the base cases of earthen pond, net cage and biofloc for the same product (tilapia). To be fair, it uses the same MAR, horizon, exchange rate, production ramp and cash-flow basis (TOC), and optionally the same sale price. For this reason, the pond figures here differ from those in the Results tab. Cycles per year and labour follow each base case: the pond pays salaries only during the cycle; the others, all year round.",
          )}
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 8 }}>
          <label
            style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12.5, color: t.ink, cursor: "pointer" }}
          >
            <input type="checkbox" checked={harmonizar} onChange={(e) => setHarmonizar(e.target.checked)} />
            {tr("Harmonizar o preço de venda entre os sistemas", "Harmonise sale price across systems")}
          </label>
          {harmonizar && (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span className="lbl" style={{ fontSize: 12.5 }}>
                {tr("Preço de comparação", "Comparison price")}
                {" ("}
                {csym(cur)}/kg)
              </span>
              <input
                className="num"
                type="number"
                step={0.05}
                value={naMoeda(precoComp, "v", cur, cx)}
                onChange={(e) => setPrecoComp({ v: +e.target.value, moedas: { v: cur } })}
                style={{ width: 100 }}
              />
            </div>
          )}
        </div>
        {!harmonizar && (
          <div style={{ fontSize: 11.5, color: t.faint, marginBottom: 8 }}>
            {tr("Cada sistema usa o preço do seu próprio caso-base.", "Each system uses its own base-case price.")}
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr repeat(3, 1fr)", gap: 0, marginTop: 6 }}>
          <div />
          {res.map((r) => (
            <div key={r.id} style={{ textAlign: "center", padding: "6px 4px" }}>
              <div style={{ fontFamily: t.fontD, fontWeight: 700, fontSize: 13.5, color: COLORS[r.id] }}>
                {trL(r.nome)}
              </div>
              <div style={{ fontSize: 10, color: stColor(r.status), fontWeight: 600 }}>{stLabel(r.status)}</div>
            </div>
          ))}
          {linhas.map((ln, idx) =>
            ln.grupo ? (
              <div
                key={idx}
                style={{
                  gridColumn: "1 / -1",
                  fontFamily: t.fontD,
                  fontWeight: 600,
                  fontSize: 11.5,
                  color: t.brand,
                  textTransform: "uppercase",
                  letterSpacing: ".04em",
                  padding: "11px 0 4px",
                  borderBottom: `1px solid ${t.line}`,
                }}
              >
                {ln.grupo}
              </div>
            ) : (
              <React.Fragment key={idx}>
                <div
                  className="lbl"
                  style={{
                    fontSize: 12.5,
                    padding: "7px 0",
                    borderBottom: `1px solid ${t.lineSoft}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  {ln.l}
                  {ln.key && (
                    <span
                      style={{
                        fontSize: 8.5,
                        background: "rgba(20,184,166,.14)",
                        color: t.brand,
                        padding: "1px 4px",
                        borderRadius: 3,
                        fontWeight: 700,
                      }}
                    >
                      ★
                    </span>
                  )}
                </div>
                {res.map((r) => (
                  <div
                    key={r.id}
                    style={{
                      textAlign: "center",
                      fontFamily: t.fontM,
                      fontSize: 13,
                      fontWeight: ln.key ? 700 : 600,
                      color: ln.key ? t.ink : t.muted,
                      padding: "7px 0",
                      borderBottom: `1px solid ${t.lineSoft}`,
                    }}
                  >
                    {ln.f(r)}
                  </div>
                ))}
              </React.Fragment>
            ),
          )}
        </div>
        <div style={{ fontSize: 11, color: t.faint, marginTop: 10, lineHeight: 1.5 }}>
          {tr(
            "★ indicadores independentes de escala — os mais confiáveis para comparar sistemas. Produção, investimento e VPL absolutos refletem a escala de cada caso-base, não apenas a eficiência do sistema. O bioflocos está em parâmetros de literatura (ainda não calibrado contra um estudo econômico de engorda) e é intensivo em energia e capital, o que eleva o custo por quilo.",
            "★ scale-independent indicators — the most reliable for comparing systems. Absolute production, investment and NPV reflect each base case's scale, not only system efficiency. Biofloc uses literature parameters (not yet calibrated against a grow-out economic study) and is energy- and capital-intensive, which raises its cost per kilo.",
          )}
        </div>
      </Card>
      <Card title={tr("Indicadores de rentabilidade (%)", "Profitability indicators (%)")} icon="◆">
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 8, fontSize: 11.5, color: t.muted }}>
          <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: t.brand }} />
            TIR
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: t.gold }} />
            {tr("Margem bruta s/ COT", "Gross margin on TOC")}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: t.accent }} />
            IL
          </span>
        </div>
        <div style={{ height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={t.lineSoft} />
              <XAxis dataKey="nome" tick={{ fontSize: 12, fill: t.muted }} />
              <YAxis tick={{ fontSize: 11, fill: t.muted }} unit="%" />
              <Tooltip formatter={(v) => nBR(v, 1) + "%"} />
              <ReferenceLine y={0} stroke={t.line} />
              <Bar dataKey="TIR" fill={t.brand} radius={[3, 3, 0, 0]} />
              <Bar dataKey="MB s/COT" fill={t.gold} radius={[3, 3, 0, 0]} />
              <Bar dataKey="IL" fill={t.accent} radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

function Card({ title, icon, note, children }) {
  return (
    <div className="card" style={{ padding: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 12 }}>
        <span style={{ color: t.accent, fontSize: 10 }}>{icon}</span>
        <span style={{ fontFamily: t.fontD, fontWeight: 600, fontSize: 14 }}>{title}</span>
        {note && (
          <span style={{ marginLeft: "auto", fontFamily: t.fontM, fontSize: 12, color: t.brand, fontWeight: 500 }}>
            {note}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

function CardT({ children, nomb }) {
  return (
    <div style={{ fontFamily: t.fontD, fontWeight: 600, fontSize: 14, marginBottom: nomb ? 0 : 12 }}>{children}</div>
  );
}

function SectionLabel({ children, color }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
      <span style={{ width: 4, height: 16, borderRadius: 2, background: color }} />
      <span style={{ fontFamily: t.fontD, fontWeight: 600, fontSize: 14, color: t.ink }}>{children}</span>
    </div>
  );
}

function Field({ label, v, on, step = 1, d, lever }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div className="lbl" style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 5 }}>
        {label}
        {lever && (
          <span
            style={{
              fontSize: 9,
              background: "rgba(20,184,166,.14)",
              color: t.brand,
              padding: "1px 5px",
              borderRadius: 4,
              fontWeight: 600,
            }}
          >
            S
          </span>
        )}
      </div>
      <input
        className="num"
        type="number"
        step={step}
        value={v}
        onChange={(e) => on(+e.target.value)}
        style={{ width: 118, flexShrink: 0 }}
      />
    </div>
  );
}

// Campo em dinheiro: mostra e recebe o valor na moeda escolhida no topo (R$ ou US$).
function MoneyF({ label, obj, k, cur, cx, on, step, lever }) {
  return <Field label={label} v={naMoeda(obj, k, cur, cx)} on={on} step={step} lever={lever} />;
}

function PctF({ label, v, on }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div className="lbl" style={{ flex: 1, minWidth: 0 }}>
        {label}
      </div>
      <div style={{ position: "relative", width: 118, flexShrink: 0 }}>
        <input
          className="num"
          type="number"
          step={5e-3}
          value={v}
          onChange={(e) => on(+e.target.value)}
          style={{ width: "100%", paddingRight: 52 }}
        />
        <span style={{ position: "absolute", right: 9, top: 8, fontSize: 11, color: t.faint, fontFamily: t.fontM }}>
          {nBR(v * 100, 1)}%
        </span>
      </div>
    </div>
  );
}

function Row({ label, value, strong, last }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "8px 0",
        borderBottom: last ? "none" : `1px solid ${t.lineSoft}`,
      }}
    >
      <span className="lbl" style={{ fontSize: 12.5 }}>
        {label}
      </span>
      <span
        style={{ fontFamily: t.fontM, fontSize: 13.5, fontWeight: strong ? 700 : 600, color: strong ? t.brand : t.ink }}
      >
        {value}
      </span>
    </div>
  );
}

function Kpi({ label, value, sub, tone = t.ink, big }) {
  return (
    <div className="card kpi" style={{ padding: "13px 15px", borderTop: `3px solid ${tone}` }}>
      <div
        style={{ fontSize: 11, color: t.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".05em" }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: t.fontM,
          fontWeight: 600,
          fontSize: big ? 22 : 18,
          color: tone,
          margin: "3px 0 1px",
          letterSpacing: "-.5px",
        }}
      >
        {value}
      </div>
      <div style={{ fontSize: 10.5, color: t.faint }}>{sub}</div>
    </div>
  );
}

export default App;
